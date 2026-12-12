import * as React from "react";
import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { cn } from "../../utils/cn";

export interface CheckboxProps
  extends React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root> {
  label?: string;
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(({ className, label, id, ...props }, ref) => {
  const generatedId = React.useId();
  const checkboxId = id ?? generatedId;
  return (
    <label className={cn("ia-checkbox", className)} htmlFor={checkboxId}>
      <CheckboxPrimitive.Root
        ref={ref}
        id={checkboxId}
        className="ia-checkbox-root"
        {...props}
      >
        <CheckboxPrimitive.Indicator className="ia-checkbox-indicator">
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden>
            <path
              d="M2.5 6.2 L4.8 8.5 L9.5 3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
      {label ? <span className="ia-checkbox-label">{label}</span> : null}
    </label>
  );
});
Checkbox.displayName = "Checkbox";
