import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "../../utils/cn";

export interface SliderProps
  extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  label?: string;
}

export const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, label, ...props }, ref) => (
  <div className={cn("ia-slider", className)}>
    {label ? <div className="ia-label">{label}</div> : null}
    <SliderPrimitive.Root ref={ref} className="ia-slider-root" {...props}>
      <SliderPrimitive.Track className="ia-slider-track">
        <SliderPrimitive.Range className="ia-slider-range" />
      </SliderPrimitive.Track>
      {(props.value ?? props.defaultValue ?? [0]).map((_, i) => (
        <SliderPrimitive.Thumb key={i} className="ia-slider-thumb" />
      ))}
    </SliderPrimitive.Root>
  </div>
));
Slider.displayName = "Slider";
