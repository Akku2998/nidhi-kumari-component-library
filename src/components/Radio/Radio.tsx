import React from "react";

import type { RadioProps } from "./Radio.types";

import "./Radio.css";

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, helperText, error, fullWidth = false, id, ...props }, ref) => {
    const radioId = id ?? `radio-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div className={`radio-wrapper ${fullWidth ? "full-width" : ""}`}>
        <label htmlFor={radioId} className="radio-label">
          <input
            ref={ref}
            id={radioId}
            type="radio"
            className="radio-input"
            {...props}
          />

          <span>{label}</span>
        </label>

        {error ? (
          <p className="radio-error">{error}</p>
        ) : (
          helperText && <p className="radio-helper">{helperText}</p>
        )}
      </div>
    );
  },
);

Radio.displayName = "Radio";
