import * as React from "react";
import * as Switch from "@radix-ui/react-switch";
import { cn } from "../../utils/cn";

export interface ToggleProps extends React.ComponentPropsWithoutRef<typeof Switch.Root> {
  label?: string;
}

export const Toggle = React.forwardRef<
  React.ElementRef<typeof Switch.Root>,
  ToggleProps
>(({ className, label, id, ...props }, ref) => {
  const generatedId = React.useId();
  const switchId = id ?? generatedId;
  return (
    <label className={cn("ia-toggle", className)} htmlFor={switchId}>
      <Switch.Root ref={ref} id={switchId} className="ia-toggle-root" {...props}>
        <Switch.Thumb className="ia-toggle-thumb" />
      </Switch.Root>
      {label ? <span className="ia-toggle-label">{label}</span> : null}
    </label>
  );
});
Toggle.displayName = "Toggle";
