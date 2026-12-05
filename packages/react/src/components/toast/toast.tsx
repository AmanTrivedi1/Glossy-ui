"use client";

import { Toast as ToastPrimitive } from "@base-ui/react/toast";
import type {
  ToastManagerAddOptions,
  ToastManagerUpdateOptions,
} from "@base-ui/react/toast";
import { forwardRef } from "react";

export type ToastType =
  | "success"
  | "info"
  | "warning"
  | "error"
  | "loading";

type ToastData = Record<string, unknown>;

export type ToastOptions = Omit<
  ToastManagerAddOptions<ToastData>,
  "type"
> & {
  type?: ToastType;
};

export type ToastUpdateOptions = Omit<
  ToastManagerUpdateOptions<ToastData>,
  "type"
> & {
  type?: ToastType;
};

type ToastPromiseMessage = string | ToastUpdateOptions;

export type ToastPromiseOptions<Value> = {
  loading: ToastPromiseMessage;
  success:
    | ToastPromiseMessage
    | ((value: Value) => ToastPromiseMessage);
  error:
    | ToastPromiseMessage
    | ((error: unknown) => ToastPromiseMessage);
};

export type ToasterProps = {
  className?: string;
  limit?: number;
  timeout?: number;
};

const toastManager = ToastPrimitive.createToastManager<ToastData>();

function toPromiseMessage(
  message: ToastPromiseMessage,
  type: ToastType,
): string | ToastManagerUpdateOptions<ToastData> {
  if (typeof message === "string") {
    return { title: message, type };
  }

  return { ...message, type: message.type ?? type };
}

export const toast = {
  add(options: ToastOptions): string {
    return toastManager.add(options);
  },
  close(id?: string): void {
    toastManager.close(id);
  },
  update(id: string, updates: ToastUpdateOptions): void {
    toastManager.update(id, updates);
  },
  promise<Value>(
    promise: Promise<Value>,
    options: ToastPromiseOptions<Value>,
  ): Promise<Value> {
    return toastManager.promise(promise, {
      loading: toPromiseMessage(options.loading, "loading"),
      success: (value) => {
        const message =
          typeof options.success === "function"
            ? options.success(value)
            : options.success;
        return toPromiseMessage(message, "success");
      },
      error: (error) => {
        const message =
          typeof options.error === "function"
            ? options.error(error)
            : options.error;
        return toPromiseMessage(message, "error");
      },
    });
  },
};

function ToastStatusIcon({ type }: { type?: string }) {
  if (
    type !== "success" &&
    type !== "info" &&
    type !== "warning" &&
    type !== "error" &&
    type !== "loading"
  ) {
    return null;
  }

  const colorClass =
    type === "error"
      ? "text-glossy-danger"
      : type === "warning"
        ? "text-glossy-foreground/75"
        : "text-glossy-primary";

  return (
    <svg
      aria-hidden="true"
      className={`mt-0.5 size-5 shrink-0 ${colorClass} ${
        type === "loading" ? "animate-spin motion-reduce:animate-none" : ""
      }`}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {type === "success" && <path d="m5 12 4 4L19 6" />}
      {type === "info" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5m0-8h.01" />
        </>
      )}
      {type === "warning" && (
        <>
          <path d="M10.3 4.3 2.7 17.5A2 2 0 0 0 4.4 20h15.2a2 2 0 0 0 1.7-2.5L13.7 4.3a2 2 0 0 0-3.4 0Z" />
          <path d="M12 9v4m0 3h.01" />
        </>
      )}
      {type === "error" && <path d="m18 6-12 12M6 6l12 12" />}
      {type === "loading" && (
        <>
          <circle className="opacity-25" cx="12" cy="12" r="9" />
          <path d="M21 12a9 9 0 0 0-9-9" />
        </>
      )}
    </svg>
  );
}

function ToastList() {
  const { toasts } = ToastPrimitive.useToastManager<ToastData>();

  return toasts.map((toastItem) => (
    <ToastPrimitive.Root
      className="pointer-events-auto relative w-full rounded-glossy-xl border border-glossy-border bg-glossy-background/95 p-glossy-4 text-glossy-foreground shadow-glossy-raised outline-none backdrop-blur-glossy-glass transition-[opacity,transform] duration-200 data-[type=success]:border-glossy-primary/40 data-[type=info]:border-glossy-primary/40 data-[type=warning]:border-glossy-border data-[type=error]:border-glossy-danger/50 data-[type=loading]:border-glossy-primary/40 data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0 data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0 motion-reduce:transition-none"
      data-slot="toast"
      key={toastItem.id}
      toast={toastItem}
    >
      <ToastPrimitive.Content className="flex items-start gap-glossy-3">
        <ToastStatusIcon type={toastItem.type} />
        <div className="grid min-w-0 flex-1 gap-glossy-1">
          {toastItem.title != null && (
            <ToastPrimitive.Title
              className="text-glossy-sm font-semibold leading-tight"
              data-slot="toast-title"
            />
          )}
          {toastItem.description != null && (
            <ToastPrimitive.Description
              className="text-glossy-sm leading-relaxed text-glossy-foreground/75"
              data-slot="toast-description"
            />
          )}
        </div>
        {toastItem.actionProps && (
          <ToastPrimitive.Action
            className="inline-flex min-h-8 shrink-0 cursor-pointer items-center justify-center rounded-glossy-full border border-glossy-border bg-glossy-surface px-glossy-3 text-glossy-xs font-medium text-glossy-foreground transition-colors hover:bg-glossy-surface-raised focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"
            data-slot="toast-action"
          />
        )}
        <ToastPrimitive.Close
          aria-label="Dismiss notification"
          className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-glossy-full text-glossy-foreground/65 transition-colors hover:bg-glossy-surface-raised hover:text-glossy-foreground focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glossy-focus motion-reduce:transition-none"
          data-slot="toast-close"
          type="button"
        >
          <svg
            aria-hidden="true"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
          >
            <path d="m18 6-12 12M6 6l12 12" />
          </svg>
        </ToastPrimitive.Close>
      </ToastPrimitive.Content>
    </ToastPrimitive.Root>
  ));
}

export const Toaster = forwardRef<
  HTMLDivElement,
  ToasterProps
>(function Toaster({ className, limit = 3, timeout = 5000 }, ref) {
  return (
    <ToastPrimitive.Provider
      limit={limit}
      timeout={timeout}
      toastManager={toastManager}
    >
      <ToastPrimitive.Portal>
        <ToastPrimitive.Viewport
          aria-label="Notifications"
          className={[
            "fixed inset-x-0 bottom-0 z-[120] mx-auto flex w-full max-w-md flex-col gap-glossy-3 p-glossy-4 sm:inset-x-auto sm:end-glossy-4",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          data-slot="toaster"
          ref={ref}
        >
          <ToastList />
        </ToastPrimitive.Viewport>
      </ToastPrimitive.Portal>
    </ToastPrimitive.Provider>
  );
});

Toaster.displayName = "Toaster";
