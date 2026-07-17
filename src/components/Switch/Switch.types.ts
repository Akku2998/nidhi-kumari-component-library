import type { InputHTMLAttributes, ReactNode } from "react";

export interface SwitchProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  /**
   * Switch label
   */
  label?: ReactNode;

  /**
   * Helper text
   */
  helperText?: string;

  /**
   * Error message
   */
  error?: string;

  /**
   * Full width
   */
  fullWidth?: boolean;
}
