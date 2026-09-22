import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "../cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "critical";

export type ButtonSize = "sm" | "md" | "lg";

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
};

/**
 * Vendored from @naveenkishor305/spine-ui (MIT).
 * Upstream also ships a `ButtonLink` built on next/link; this app is not
 * on Next.js, so router links render a react-router Link with the same
 * "spine-button" class instead (see src/components/LinkButton.tsx).
 */
export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  loading = false,
  startIcon,
  endIcon,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      data-variant={variant}
      data-size={size}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn("spine-button", fullWidth && "w-full", className)}
      {...props}
    >
      {loading ? (
        <span className="spine-spinner" aria-hidden="true" />
      ) : (
        startIcon
      )}
      <span>{children}</span>
      {!loading ? endIcon : null}
    </button>
  );
}
