import React from "react";

import type { TextareaProps } from "./Textarea.types";

import "./Textarea.css";

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      helperText,
      error,
      showCount = false,
      fullWidth = true,
      resize = "vertical",
      value,
      onChange,
      ...props
    },
    ref,
  ) => {
    const currentLength = value?.toString().length || 0;

    return (
      <div className={`textarea-wrapper ${fullWidth ? "full-width" : ""}`}>
        {label && (
          <label className="textarea-label">
            {label}

            {props.required && <span className="required">*</span>}
          </label>
        )}

        <textarea
          ref={ref}
          className={`
textarea
${error ? "error" : ""}
`}
          style={{
            resize,
          }}
          value={value}
          onChange={onChange}
          {...props}
        />

        <div className="bottom-section">
          {error ? (
            <p className="error-text">{error}</p>
          ) : (
            helperText && <p className="helper-text">{helperText}</p>
          )}

          {showCount && props.maxLength && (
            <p className="counter">
              {currentLength}/{props.maxLength}
            </p>
          )}
        </div>
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
