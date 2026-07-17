import React from "react";

import type { SwitchProps } from "./Switch.types";

import "./Switch.css";

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ label, helperText, error, fullWidth = false, id, ...props }, ref) => {
    const switchId = id ?? `switch-${Math.random().toString(36).slice(2, 9)}`;

    return (
      <div className={`switch-wrapper ${fullWidth ? "full-width" : ""}`}>
        <label htmlFor={switchId} className="switch-label">
          <input
            ref={ref}
            id={switchId}
            type="checkbox"
            className="switch-input"
            {...props}
          />

          <span className="switch-slider" />

          {label && <span className="switch-text">{label}</span>}
        </label>

        {error ? (
          <p className="switch-error">{error}</p>
        ) : (
          helperText && <p className="switch-helper">{helperText}</p>
        )}
      </div>
    );
  },
);

Switch.displayName = "Switch";
