import React from "react";
import type { InputProps } from "./Input.types";
import "./Input.css";

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      prefix,
      suffix,
      variant = "text",
      fullWidth = true,
      ...props
    },
    ref,
  ) => {
    return (
      <div className={`input-wrapper ${fullWidth ? "full-width" : ""}`}>
        {label && (
          <label className="input-label">
            {label}

            {props.required && <span className="required">*</span>}
          </label>
        )}

        <div
          className={`
input-container
${error ? "has-error" : ""}
`}
        >
          {prefix && <span className="prefix">{prefix}</span>}

          <input
            ref={ref}
            className="input"
            type={
              variant === "password"
                ? "password"
                : variant === "number"
                  ? "number"
                  : variant === "search"
                    ? "search"
                    : "text"
            }
            {...props}
          />

          {suffix && <span className="suffix">{suffix}</span>}
        </div>

        {error ? (
          <p className="error-text">{error}</p>
        ) : (
          helperText && <p className="helper-text">{helperText}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";
