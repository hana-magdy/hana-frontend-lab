import type { ChangeEventHandler, TextareaHTMLAttributes } from "react";
import { cn } from "../../../utils/cn";

type NativeTextAreaProps = Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  "className" | "id" | "name" | "value" | "defaultValue" | "onChange"
>;

export interface TextAreaProps extends NativeTextAreaProps {
  name: string;
  value: string;
  onChange: ChangeEventHandler<HTMLTextAreaElement>;
  label?: string;
  hint?: string;
  error?: string;
  maxLength?: number;
  showCount?: boolean;
}

export function TextArea({
  name,
  value,
  onChange,
  label,
  hint,
  error,
  maxLength,
  showCount,
  disabled,
  required,
  rows = 4,
  ...props
}: TextAreaProps) {
  const charCount = value.length;
  const isOverLimit = maxLength !== undefined && charCount > maxLength;
  const hasError = Boolean(error) || isOverLimit;

  const resolvedError =
    error ??
    (isOverLimit
      ? `Character limit exceeded (${charCount}/${maxLength})`
      : undefined);

  const shouldShowCount = showCount ?? maxLength !== undefined;
  const hintId = `${name}-hint`;
  const errorId = `${name}-error`;
  const countId = `${name}-count`;

  const describedBy =
    [
      hasError ? errorId : hint ? hintId : undefined,
      shouldShowCount ? countId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

  const hasFooter = Boolean(resolvedError || hint || shouldShowCount);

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

      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        aria-invalid={hasError || undefined}
        aria-describedby={describedBy}
        className={cn(
          "w-full resize-y rounded-input border bg-neutral-50 px-3.5 py-2.5 text-sm leading-5 text-neutral-900 placeholder:text-neutral-500 transition-colors outline-none",
          hasError
            ? "border-error-300 focus:border-error-600 focus:ring-2 focus:ring-error-500/20"
            : "border-neutral-200 focus:border-primary-700 focus:ring-2 focus:ring-primary-500/20",
          "disabled:cursor-not-allowed disabled:border-neutral-100 disabled:bg-neutral-100 disabled:text-neutral-400 disabled:placeholder:text-neutral-400",
        )}
        {...props}
      />

      {hasFooter && (
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            {resolvedError ? (
              <p
                id={errorId}
                role="alert"
                className="text-sm leading-5 text-error-600"
              >
                {resolvedError}
              </p>
            ) : (
              hint && (
                <p id={hintId} className="text-sm leading-5 text-neutral-500">
                  {hint}
                </p>
              )
            )}
          </div>

          {shouldShowCount && (
            <span
              id={countId}
              aria-live="polite"
              className={cn(
                "shrink-0 text-sm leading-5 tabular-nums",
                disabled
                  ? "text-neutral-500"
                  : isOverLimit
                    ? "font-medium text-error-600"
                    : "text-neutral-500",
              )}
            >
              {maxLength !== undefined
                ? `${charCount}/${maxLength}`
                : charCount}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
