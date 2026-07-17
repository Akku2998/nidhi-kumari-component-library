import React from "react";

/**
 * Available button variants.
 */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "success";

/**
 * Available button sizes.
 */
export type ButtonSize = "sm" | "md" | "lg";

/**
 * Button Props
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Button style variant
   */
  variant?: ButtonVariant;

  /**
   * Button size
   */
  size?: ButtonSize;

  /**
   * Shows loading state
   */
  loading?: boolean;

  /**
   * Stretch button to full width
   */
  fullWidth?: boolean;

  /**
   * Left icon
   */
  leftIcon?: React.ReactNode;

  /**
   * Right icon
   */
  rightIcon?: React.ReactNode;

  /**
   * Custom background color
   */
  backgroundColor?: string;

  /**
   * Button content
   */
  children: React.ReactNode;
}
