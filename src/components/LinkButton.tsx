import type { ComponentProps, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../design-system/cn";

export interface LinkButtonProps extends ComponentProps<typeof Link> {
  variant?: "primary" | "secondary" | "tertiary" | "critical";
  size?: "sm" | "md" | "lg";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  fullWidth?: boolean;
}

/**
 * Router link styled with the Spine button classes, mirroring the
 * upstream ButtonLink (which is Next.js-specific).
 */
export function LinkButton({
  variant = "primary",
  size = "md",
  startIcon,
  endIcon,
  fullWidth = false,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      data-variant={variant}
      data-size={size}
      className={cn("spine-button", fullWidth && "w-full", className)}
      {...props}
    >
      {startIcon}
      <span>{children}</span>
      {endIcon}
    </Link>
  );
}
