import React from "react";

import type { CheckboxProps } from "./Checkbox.types";

import "./Checkbox.css";

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, helperText, error, fullWidth = false, id, ...props }, ref) => {
    const checkboxId =
      id ?? `checkbox-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div className={`checkbox-wrapper ${fullWidth ? "full-width" : ""}`}>
        <label htmlFor={checkboxId} className="checkbox-label">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className="checkbox-input"
            {...props}
          />

          <span>{label}</span>
        </label>

        {error ? (
          <p className="checkbox-error">{error}</p>
        ) : (
          helperText && <p className="checkbox-helper">{helperText}</p>
        )}
      </div>
    );
  },
);

Checkbox.displayName = "Checkbox";
