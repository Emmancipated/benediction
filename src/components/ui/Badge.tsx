import type { ReactNode } from "react";

type BadgeVariant = "success" | "warning" | "error" | "info" | "primary" | "neutral";

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  children: ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-success-light text-green-700",
  warning: "bg-warning-light text-yellow-800",
  error: "bg-error-light text-red-700",
  info: "bg-info-light text-blue-700",
  primary: "bg-primary-100 text-primary-700",
  neutral: "bg-neutral-100 text-neutral-600",
};

const dotColors: Record<BadgeVariant, string> = {
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
  primary: "bg-primary-500",
  neutral: "bg-neutral-400",
};

export default function Badge({ variant = "neutral", dot = true, children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}
