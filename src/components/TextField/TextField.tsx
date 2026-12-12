import * as React from "react";
import { cn } from "../../utils/cn";

export interface TextFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  hint?: string;
  error?: string;
  size?: "sm" | "md" | "lg";
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      className,
      label,
      hint,
      error,
      size = "md",
      id,
      startAdornment,
      endAdornment,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
    return (
      <div className={cn("ia-field", className)}>
        {label ? (
          <label className="ia-label" htmlFor={inputId}>
            {label}
          </label>
        ) : null}
        <div className={cn("ia-input-wrap", `ia-input-wrap--${size}`, error && "ia-input-wrap--error")}>
          {startAdornment ? <span className="ia-input-adornment">{startAdornment}</span> : null}
          <input
            ref={ref}
            id={inputId}
            className="ia-input"
            aria-invalid={!!error || undefined}
            aria-describedby={describedBy}
            {...props}
          />
          {endAdornment ? <span className="ia-input-adornment">{endAdornment}</span> : null}
        </div>
        {error ? (
          <p id={`${inputId}-error`} className="ia-field-msg ia-field-msg--error" role="alert">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="ia-field-msg">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);
TextField.displayName = "TextField";
