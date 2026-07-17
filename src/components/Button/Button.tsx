import { forwardRef } from "react";
import "./Button.css";
import type { ButtonProps } from "./Button.types";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      disabled = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      backgroundColor,
      children,
      className = "",
      style,
      type = "button",
      ...rest
    },
    ref,
  ) => {
    const classes = [
      "btn",
      `btn-${variant}`,
      `btn-${size}`,
      fullWidth ? "btn-full" : "",
      loading ? "btn-loading" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        className={classes}
        style={{
          backgroundColor,
          ...style,
        }}
        aria-disabled={disabled || loading}
        {...rest}
      >
        {loading ? (
          <>
            <span className="btn-spinner" />
            Loading...
          </>
        ) : (
          <>
            {leftIcon && <span className="btn-left-icon">{leftIcon}</span>}

            <span>{children}</span>

            {rightIcon && <span className="btn-right-icon">{rightIcon}</span>}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";
