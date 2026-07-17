import type { InputHTMLAttributes, ReactNode } from "react";

export type InputVariant = "text" | "password" | "search" | "number";

export interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "prefix"
> {
  /**
   * Input label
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
   * Content before input
   */
  prefix?: ReactNode;

  /**
   * Content after input
   */
  suffix?: ReactNode;

  /**
   * Input behavior
   */
  variant?: InputVariant;

  /**
   * Full width input
   */
  fullWidth?: boolean;
}
