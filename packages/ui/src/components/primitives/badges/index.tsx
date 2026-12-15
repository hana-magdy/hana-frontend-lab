import { size, variant } from "../../../types";
import { cn } from "../../../utils/cn";

const variantClasses: Record<variant, string> = {
  primary: "bg-primary-50 text-primary-700 border border-primary-200",
  secondary: "bg-secondary-50 text-secondary-700 border border-secondary-200",
  success: "bg-success-50 text-success-700 border border-success-200",
  warning: "bg-warning-50 text-warning-700 border border-warning-200",
  error: "bg-error-50 text-error-700 border border-error-200",
};

const sizeClasses: Record<size, string> = {
  small: "text-xs px-1.5 py-0.5",
  medium: "text-sm px-2 py-0.5",
  large: "text-base px-2.5 py-1",
};

export function Badge({
  children,
  variant,
  size,
}: {
  children: React.ReactNode;
  variant: variant;
  size: size;
}) {
  return (
    <span
      className={cn(
        "rounded-full font-normal text-justify",
        variantClasses[variant],
        sizeClasses[size],
      )}
    >
      {children}
    </span>
  );
}
