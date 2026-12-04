"use client";

import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type Dispatch,
  type SetStateAction,
} from "react";

export type AvatarSize = "default" | "sm" | "lg";
type AvatarImageStatus = "loading" | "loaded" | "error";

export type AvatarProps = ComponentPropsWithoutRef<"div"> & {
  size?: AvatarSize;
};
export type AvatarImageProps = Omit<
  ComponentPropsWithoutRef<"img">,
  "alt" | "src"
> & {
  alt: string;
  src: string;
};
export type AvatarFallbackProps = ComponentPropsWithoutRef<"div">;
export type AvatarBadgeProps = ComponentPropsWithoutRef<"span">;
export type AvatarGroupProps = ComponentPropsWithoutRef<"div">;
export type AvatarGroupCountProps = ComponentPropsWithoutRef<"span"> & {
  size?: AvatarSize;
};

type AvatarContextValue = {
  imageStatus: AvatarImageStatus;
  setImageStatus: Dispatch<SetStateAction<AvatarImageStatus>>;
};

const AvatarContext = createContext<AvatarContextValue | null>(null);

const sizeClasses: Record<AvatarSize, string> = {
  default: "size-10 text-glossy-sm",
  sm: "size-8 text-glossy-xs",
  lg: "size-12 text-glossy-base",
};

function joinClasses(...classNames: Array<string | undefined>): string {
  return classNames.filter(Boolean).join(" ");
}

function useAvatarContext(partName: string): AvatarContextValue {
  const context = useContext(AvatarContext);

  if (!context) {
    throw new Error(`${partName} must be used within Avatar.`);
  }

  return context;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  function Avatar({ children, className, size = "default", ...props }, ref) {
    const [imageStatus, setImageStatus] =
      useState<AvatarImageStatus>("loading");
    const contextValue = useMemo(
      () => ({ imageStatus, setImageStatus }),
      [imageStatus],
    );

    return (
      <AvatarContext.Provider value={contextValue}>
        <div
          {...props}
          ref={ref}
          className={joinClasses(
            "group/avatar relative inline-flex shrink-0 items-center justify-center rounded-glossy-full border border-glossy-border bg-glossy-surface-raised font-medium text-glossy-foreground",
            sizeClasses[size],
            className,
          )}
          data-image-status={imageStatus}
          data-size={size}
          data-slot="avatar"
        >
          {children}
        </div>
      </AvatarContext.Provider>
    );
  },
);

export const AvatarImage = forwardRef<HTMLImageElement, AvatarImageProps>(
  function AvatarImage({ alt, className, onError, onLoad, src, ...props }, ref) {
    const { setImageStatus } = useAvatarContext("AvatarImage");
    const imageRef = useRef<HTMLImageElement | null>(null);
    const mergedRef = useCallback(
      (node: HTMLImageElement | null) => {
        imageRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref],
    );

    useEffect(() => {
      const image = imageRef.current;
      if (!image) {
        return;
      }

      setImageStatus(
        image.complete
          ? image.naturalWidth > 0
            ? "loaded"
            : "error"
          : "loading",
      );
    }, [setImageStatus, src]);

    return (
      <img
        {...props}
        ref={mergedRef}
        alt={alt}
        className={joinClasses(
          "absolute inset-0 size-full rounded-glossy-full object-cover transition-opacity motion-reduce:transition-none group-data-[image-status=loading]/avatar:invisible group-data-[image-status=loading]/avatar:opacity-0 group-data-[image-status=error]/avatar:hidden",
          className,
        )}
        data-slot="avatar-image"
        onError={(event) => {
          setImageStatus("error");
          onError?.(event);
        }}
        onLoad={(event) => {
          setImageStatus("loaded");
          onLoad?.(event);
        }}
        src={src}
      />
    );
  },
);

export const AvatarFallback = forwardRef<
  HTMLDivElement,
  AvatarFallbackProps
>(function AvatarFallback({ className, hidden = false, style, ...props }, ref) {
  const { imageStatus } = useAvatarContext("AvatarFallback");
  const isHidden = hidden || imageStatus === "loaded";

  return (
    <div
      {...props}
      ref={ref}
      className={joinClasses(
        "relative z-10 inline-flex size-full items-center justify-center rounded-glossy-full bg-glossy-surface-raised",
        className,
      )}
      data-slot="avatar-fallback"
      hidden={isHidden}
      style={{ ...style, display: isHidden ? "none" : style?.display }}
    />
  );
});

export const AvatarBadge = forwardRef<HTMLSpanElement, AvatarBadgeProps>(
  function AvatarBadge({ className, ...props }, ref) {
    useAvatarContext("AvatarBadge");

    return (
      <span
        {...props}
        ref={ref}
        className={joinClasses(
          "absolute bottom-0 end-0 z-20 inline-flex size-3.5 items-center justify-center rounded-glossy-full border-2 border-glossy-background bg-glossy-primary text-glossy-primary-foreground [&_svg]:size-2.5",
          className,
        )}
        data-slot="avatar-badge"
      />
    );
  },
);

export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  function AvatarGroup({ className, ...props }, ref) {
    return (
      <div
        {...props}
        ref={ref}
        className={joinClasses(
          "flex items-center [&>*]:relative [&>*]:ring-2 [&>*]:ring-glossy-background [&>*+*]:-ms-3",
          className,
        )}
        data-slot="avatar-group"
      />
    );
  },
);

export const AvatarGroupCount = forwardRef<
  HTMLSpanElement,
  AvatarGroupCountProps
>(function AvatarGroupCount(
  { className, size = "default", ...props },
  ref,
) {
  return (
    <span
      {...props}
      ref={ref}
      className={joinClasses(
        "inline-flex shrink-0 items-center justify-center rounded-glossy-full border border-glossy-border bg-glossy-surface-raised font-medium text-glossy-foreground",
        sizeClasses[size],
        className,
      )}
      data-size={size}
      data-slot="avatar-group-count"
    />
  );
});
