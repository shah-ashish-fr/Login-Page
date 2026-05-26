"use client";

import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  helperText?: string;
  inputClassName?: string;
  label?: string;
  leftIcon?: ReactNode;
  rightElement?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      error,
      helperText,
      id,
      inputClassName,
      label,
      leftIcon,
      rightElement,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = error
      ? `${inputId}-error`
      : helperText
        ? `${inputId}-helper`
        : undefined;

    return (
      <div className={cn("space-y-2", className)}>
        {label ? (
          <label className="text-sm font-semibold text-ink-soft" htmlFor={inputId}>
            {label}
          </label>
        ) : null}

        <div className="relative">
          {leftIcon ? (
            <span className="pointer-events-none absolute left-3 top-1/2 flex -translate-y-1/2 text-muted-foreground">
              {leftIcon}
            </span>
          ) : null}

          <input
            aria-describedby={descriptionId}
            aria-invalid={Boolean(error)}
            className={cn(
              "h-12 w-full rounded-2xl border border-border bg-white/72 px-4 text-sm text-foreground shadow-sm outline-none backdrop-blur transition duration-200 placeholder:text-muted-foreground/72 hover:border-brand/40 focus:border-brand focus:bg-white focus:ring-4 focus:ring-ring disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground",
              leftIcon ? "pl-11" : undefined,
              rightElement ? "pr-11" : undefined,
              error ? "border-danger focus:border-danger focus:ring-danger/10" : undefined,
              inputClassName,
            )}
            id={inputId}
            ref={ref}
            {...props}
          />

          {rightElement ? (
            <span className="absolute right-3 top-1/2 flex -translate-y-1/2">
              {rightElement}
            </span>
          ) : null}
        </div>

        {error ? (
          <p className="text-sm text-danger" id={`${inputId}-error`}>
            {error}
          </p>
        ) : helperText ? (
          <p className="text-sm text-muted-foreground" id={`${inputId}-helper`}>
            {helperText}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
