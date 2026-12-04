"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type ComponentPropsWithoutRef,
  type FocusEvent,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";

export type InputOTPProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "defaultValue" | "maxLength" | "size" | "type" | "value"
> & {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  allowedPattern?: string;
  mask?: boolean;
  groupSize?: number;
  separator?: ReactNode;
  inputClassName?: string;
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function createPatternMatcher(pattern?: string): RegExp | undefined {
  if (!pattern) return undefined;
  return new RegExp(`^(?:${pattern})$`);
}

function sanitizeValue(
  value: string,
  length: number,
  pattern?: string,
): string {
  const matcher = createPatternMatcher(pattern);
  let sanitized = "";

  for (const character of Array.from(value)) {
    const candidate = sanitized + character;
    if (matcher) {
      matcher.lastIndex = 0;
      if (!matcher.test(candidate)) continue;
    }

    sanitized = candidate;
    if (Array.from(sanitized).length >= length) break;
  }

  return sanitized;
}

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

function requirePositiveInteger(value: number, name: string): number {
  if (!Number.isInteger(value) || value < 1) {
    throw new RangeError(`InputOTP ${name} must be a positive integer.`);
  }
  return value;
}

export const InputOTP = forwardRef<HTMLInputElement, InputOTPProps>(
  function InputOTP(
    {
      allowedPattern,
      className,
      defaultValue,
      dir,
      disabled = false,
      groupSize,
      inputClassName,
      length = 6,
      mask = false,
      onBlur,
      onChange,
      onComplete,
      onFocus,
      onKeyUp,
      onPaste,
      onPointerDown,
      onSelect,
      onValueChange,
      readOnly = false,
      separator = "-",
      value,
      inputMode = "numeric",
      autoComplete = "one-time-code",
      ...props
    },
    forwardedRef,
  ) {
    const slotCount = requirePositiveInteger(length, "length");
    const groupingSize =
      groupSize === undefined
        ? undefined
        : requirePositiveInteger(groupSize, "groupSize");
    const initialValue = sanitizeValue(
      defaultValue ?? "",
      slotCount,
      allowedPattern,
    );
    const initialValueRef = useRef(initialValue);

    const [uncontrolledValue, setUncontrolledValue] = useState(
      initialValueRef.current,
    );
    const [activeIndex, setActiveIndex] = useState(0);
    const [focused, setFocused] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const isControlled = value !== undefined;
    const currentValue = sanitizeValue(
      isControlled ? value : uncontrolledValue,
      slotCount,
      allowedPattern,
    );
    const characters = Array.from(currentValue);

    const setInputRef = useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        assignRef(forwardedRef, node);
      },
      [forwardedRef],
    );

    useEffect(() => {
      if (isControlled) return;

      const form = inputRef.current?.form;
      if (!form) return;

      const handleFormReset = () => {
        queueMicrotask(() => {
          setUncontrolledValue(initialValueRef.current);
          setActiveIndex(0);
        });
      };

      form.addEventListener("reset", handleFormReset);
      return () => form.removeEventListener("reset", handleFormReset);
    }, [isControlled]);

    const updateValue = useCallback(
      (nextValue: string) => {
        const next = sanitizeValue(nextValue, slotCount, allowedPattern);
        if (next === currentValue) return;

        if (!isControlled) setUncontrolledValue(next);
        onValueChange?.(next);
        if (next.length === slotCount) onComplete?.(next);
      },
      [
        allowedPattern,
        currentValue,
        isControlled,
        slotCount,
        onComplete,
        onValueChange,
      ],
    );

    const setActiveFromSelection = (input: HTMLInputElement) => {
      setActiveIndex(input.selectionStart ?? characters.length);
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      const next = sanitizeValue(
        event.currentTarget.value,
        slotCount,
        allowedPattern,
      );
      updateValue(next);
      setActiveFromSelection(event.currentTarget);
      onChange?.(event);
    };

    const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
      onPaste?.(event);
      if (event.defaultPrevented || disabled || readOnly) return;

      const pastedValue = event.clipboardData.getData("text");
      if (!pastedValue) return;

      event.preventDefault();
      const input = event.currentTarget;
      const pasted = sanitizeValue(pastedValue, slotCount, allowedPattern);
      const start = input.selectionStart ?? characters.length;
      const end = input.selectionEnd ?? start;
      let nextValue: string;
      let caretIndex: number;

      if (pasted.length >= length) {
        nextValue = pasted;
        caretIndex = pasted.length;
      } else {
        const prefix = characters.slice(0, start).join("");
        const suffix = characters.slice(end).join("");
        const available = Math.max(0, length - prefix.length - suffix.length);
        const insertion = sanitizeValue(pasted, available, allowedPattern);
        nextValue = `${prefix}${insertion}${suffix}`.slice(0, length);
        caretIndex = prefix.length + insertion.length;
      }

      updateValue(nextValue);
      setActiveIndex(caretIndex);
      input.setSelectionRange(caretIndex, caretIndex);
    };

    const handlePointerDown = (event: PointerEvent<HTMLInputElement>) => {
      onPointerDown?.(event);
      if (event.defaultPrevented || disabled || readOnly) return;

      const root = rootRef.current;
      const input = event.currentTarget;
      const bounds = root?.getBoundingClientRect();
      if (!root || !bounds || bounds.width <= 0) return;

      event.preventDefault();
      const relativeX = Math.max(
        0,
        Math.min(0.999999, (event.clientX - bounds.left) / bounds.width),
      );
      const direction =
        dir ??
        root.ownerDocument.defaultView?.getComputedStyle(root).direction;
      const isRtl = direction === "rtl";
      const logicalPosition = isRtl ? 1 - relativeX : relativeX;
      const selection = Math.floor(logicalPosition * slotCount);
      input.focus();
      input.setSelectionRange(selection, selection);
      setActiveIndex(selection);
    };

    const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
      setFocused(true);
      setActiveFromSelection(event.currentTarget);
      onFocus?.(event);
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      setFocused(false);
      onBlur?.(event);
    };

    const slots: ReactNode[] = [];
    for (let index = 0; index < slotCount; index += 1) {
      slots.push(
        <span
          className="glossy-input-otp-slot"
          data-active={
            focused && Math.min(activeIndex, slotCount - 1) === index
              ? "true"
              : undefined
          }
          data-filled={characters[index] !== undefined ? "true" : undefined}
          data-slot="input-otp-slot"
          key={`slot-${index}`}
        >
          {characters[index] === undefined
            ? null
            : mask
              ? "•"
              : characters[index]}
        </span>,
      );

      if (
        groupingSize !== undefined &&
        index + 1 < slotCount &&
        (index + 1) % groupingSize === 0
      ) {
        slots.push(
          <span
            aria-hidden="true"
            className="glossy-input-otp-separator"
            data-slot="input-otp-separator"
            key={`separator-${index}`}
          >
            {separator}
          </span>,
        );
      }
    }

    return (
      <div
        className={joinClasses("glossy-input-otp", className)}
        data-disabled={disabled ? "true" : undefined}
        data-focused={focused ? "true" : undefined}
        data-invalid={props["aria-invalid"] ? "true" : undefined}
        data-slot="input-otp"
        data-value-length={characters.length}
        dir={dir}
        ref={rootRef}
      >
        <input
          {...props}
          ref={setInputRef}
          autoComplete={autoComplete}
          className={joinClasses("glossy-input-otp-input", inputClassName)}
          dir={dir}
          disabled={disabled}
          inputMode={inputMode}
          maxLength={slotCount}
          onBlur={handleBlur}
          onChange={handleChange}
          onFocus={handleFocus}
          onKeyUp={(event) => {
            setActiveFromSelection(event.currentTarget);
            onKeyUp?.(event);
          }}
          onPaste={handlePaste}
          onPointerDown={handlePointerDown}
          onSelect={(event) => {
            setActiveFromSelection(event.currentTarget);
            onSelect?.(event);
          }}
          readOnly={readOnly}
          type="text"
          value={currentValue}
        />
        <div aria-hidden="true" className="glossy-input-otp-slots">
          {slots}
        </div>
      </div>
    );
  },
);
