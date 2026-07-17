import React from "react";

import type { TextFieldProps } from "./TextField.types";

import "./TextField.css";

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      helperText,
      error,
      prefix,
      suffix,
      showCount = false,
      maxLength,
      fullWidth = true,
      value,
      onChange,
      ...props
    },
    ref,
  ) => {
    const currentLength = value?.toString().length || 0;

    return (
      <div className={`textfield-wrapper ${fullWidth ? "full-width" : ""}`}>
        {label && (
          <label className="textfield-label">
            {label}

            {props.required && <span className="required">*</span>}
          </label>
        )}

        <div className={`textfield-container ${error ? "error" : ""}`}>
          {prefix && <span className="prefix">{prefix}</span>}

          <input
            ref={ref}
            className="textfield-input"
            value={value}
            maxLength={maxLength}
            onChange={onChange}
            {...props}
          />

          {suffix && <span className="suffix">{suffix}</span>}
        </div>

        <div className="bottom-area">
          {error ? (
            <p className="error-text">{error}</p>
          ) : (
            helperText && <p className="helper-text">{helperText}</p>
          )}

          {showCount && maxLength && (
            <p className="counter">
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  },
);

TextField.displayName = "TextField";
