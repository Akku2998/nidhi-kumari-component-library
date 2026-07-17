import type { InputHTMLAttributes, ReactNode } from "react";

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size" | "prefix"
> {
  /**
   * Field label
   */
  label?: string;

  /**
   * Helper text
   */
  helperText?: string;

  /**
   * Error message
   */
  error?: string;

  /**
   * Left content
   */
  prefix?: ReactNode;

  /**
   * Right content
   */
  suffix?: ReactNode;

  /**
   * Show character count
   */
  showCount?: boolean;

  /**
   * Maximum characters
   */
  maxLength?: number;

  /**
   * Full width
   */
  fullWidth?: boolean;
}
