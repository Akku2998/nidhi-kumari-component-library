import type { TextareaHTMLAttributes } from "react";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * Textarea label
   */
  label?: string;

  /**
   * Helper message
   */
  helperText?: string;

  /**
   * Error message
   */
  error?: string;

  /**
   * Show character counter
   */
  showCount?: boolean;

  /**
   * Full width textarea
   */
  fullWidth?: boolean;

  /**
   * Resize behavior
   */
  resize?: "none" | "vertical" | "horizontal" | "both";
}
