import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "link-primary"
  | "link-secondary"
  | "destructive";

export type ButtonSize = "medium" | "large" | "extra-large" | "2-extra-large";

interface NativeButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "className" | "children"
> {}

interface BaseButtonProps extends NativeButtonProps {
  /** Visual hierarchy from the GreatFrontEnd Button spec */
  variant?: ButtonVariant;
  /** Controls padding, icon size, and typography */
  size?: ButtonSize;
}

export type ButtonProps =
  | (BaseButtonProps & {
      /** Renders a square icon-only button; requires aria-label for screen readers */
      iconOnly: true;
      icon: ReactNode;
      "aria-label": string;
      leftIcon?: never;
      rightIcon?: never;
      children?: never;
    })
  | (BaseButtonProps & {
      iconOnly?: false;
      icon?: never;
      leftIcon?: ReactNode;
      rightIcon?: ReactNode;
      children: ReactNode;
    });

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-700 text-white shadow-xs hover:bg-primary-800 focus-visible:bg-primary-800 focus-visible:ring-4 focus-visible:ring-primary-500/20 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none",
  secondary:
    "bg-white text-secondary-900 border border-secondary-200 shadow-xs hover:bg-secondary-50 focus-visible:bg-secondary-50 focus-visible:ring-4 focus-visible:ring-secondary-500/20 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:border-transparent disabled:shadow-none",
  tertiary:
    "bg-transparent text-primary-700 hover:bg-secondary-50 focus-visible:bg-secondary-50 focus-visible:ring-4 focus-visible:ring-primary-500/20 disabled:text-neutral-400 disabled:hover:bg-transparent",
  "link-primary":
    "bg-transparent text-primary-700 hover:text-primary-800 focus-visible:ring-4 focus-visible:ring-primary-500/20 disabled:text-neutral-400 p-0 shadow-none",
  "link-secondary":
    "bg-transparent text-secondary-700 hover:text-secondary-900 focus-visible:ring-4 focus-visible:ring-secondary-500/20 disabled:text-neutral-400 p-0 shadow-none",
  destructive:
    "bg-error-600 text-white shadow-xs hover:bg-error-700 focus-visible:bg-error-700 focus-visible:ring-4 focus-visible:ring-error-500/20 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:shadow-none",
};

const sizeClasses: Record<ButtonSize, string> = {
  medium: "px-3.5 py-2.5 text-sm leading-5 gap-1.5",
  large: "px-4 py-2.5 text-base leading-6 gap-2",
  "extra-large": "px-5 py-3 text-base leading-6 gap-2",
  "2-extra-large": "px-6 py-4 text-lg leading-7 gap-2.5",
};

const linkSizeClasses: Record<ButtonSize, string> = {
  medium: "gap-1.5 text-sm leading-5",
  large: "gap-2 text-base leading-6",
  "extra-large": "gap-2 text-base leading-6",
  "2-extra-large": "gap-2.5 text-lg leading-7",
};

const iconOnlySizeClasses: Record<ButtonSize, string> = {
  medium: "p-2.5",
  large: "p-3",
  "extra-large": "p-3.5",
  "2-extra-large": "p-4",
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "medium",
    type = "button",
    ...rest
  } = props;

  const isLinkVariant =
    variant === "link-primary" || variant === "link-secondary";

  if (props.iconOnly) {
    const {
      iconOnly: _iconOnly,
      icon,
      ...buttonAttrs
    } = rest as Extract<ButtonProps, { iconOnly: true }>;

    return (
      <button
        type={type}
        className={cn(
          "inline-flex items-center justify-center rounded-sm font-medium transition-colors cursor-pointer outline-none disabled:cursor-not-allowed",
          iconOnlySizeClasses[size],
          variantClasses[variant],
        )}
        {...buttonAttrs}
      >
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center"
        >
          {icon}
        </span>
      </button>
    );
  }

  const {
    iconOnly: _iconOnly,
    leftIcon,
    rightIcon,
    children,
    ...buttonAttrs
  } = rest as Extract<ButtonProps, { iconOnly?: false }>;

  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-sm font-medium transition-colors cursor-pointer outline-none disabled:cursor-not-allowed",
        isLinkVariant ? linkSizeClasses[size] : sizeClasses[size],
        variantClasses[variant],
      )}
      {...buttonAttrs}
    >
      {leftIcon && (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center"
        >
          {leftIcon}
        </span>
      )}
      {children}
      {rightIcon && (
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center"
        >
          {rightIcon}
        </span>
      )}
    </button>
  );
}
