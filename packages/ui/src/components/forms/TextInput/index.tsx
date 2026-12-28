import type { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../utils/cn";

type NativeInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "className" | "id" | "name"
>;

export interface TextInputProps extends NativeInputProps {
  name: string;
  label?: string;
  hint?: string;
  error?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function TextInput({
  name,
  label,
  hint,
  error,
  leftIcon,
  rightIcon,
  disabled,
  required,
  ...props
}: TextInputProps) {
  const hasError = Boolean(error);
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const describedBy = hasError ? errorId : hint ? hintId : undefined;

  return (
    <div className="flex w-full flex-col gap-1.5">
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium leading-5 text-neutral-700"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-0.5 text-error-600">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center">
        {leftIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 inline-flex shrink-0 items-center justify-center text-neutral-400"
          >
            {leftIcon}
          </span>
        )}

        <input
          id={name}
          name={name}
          disabled={disabled}
          required={required}
          aria-invalid={hasError || undefined}
          aria-describedby={describedBy}
          className={cn(
            "w-full rounded-input border border-neutral-200 bg-neutral-50 py-2.5 text-sm leading-5 text-neutral-900 placeholder:text-neutral-500 transition-colors outline-none",
            leftIcon ? "pl-10" : "pl-3.5",
            rightIcon ? "pr-10" : "pr-3.5",
            hasError
              ? "focus:border-error-600 focus:ring-2 focus:ring-error-500/20"
              : "focus:border-primary-700 focus:ring-2 focus:ring-primary-500/20",
            "disabled:cursor-not-allowed disabled:border-neutral-100 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:placeholder:text-neutral-400",
          )}
          {...props}
        />

        {rightIcon && (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute right-3.5 inline-flex shrink-0 items-center justify-center",
              !disabled && hasError ? "text-error-600" : "text-neutral-400",
            )}
          >
            {rightIcon}
          </span>
        )}
      </div>

      {hasError ? (
        <p
          id={errorId}
          role="alert"
          className="text-sm leading-5 text-error-600"
        >
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="text-sm leading-5 text-neutral-500">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
