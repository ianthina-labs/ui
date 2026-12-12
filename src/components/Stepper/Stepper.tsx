import { cn } from "../../utils/cn";

export interface StepperStep {
  id: string;
  label: string;
  description?: string;
}

export interface StepperProps {
  steps: StepperStep[];
  current: number;
  className?: string;
}

export function Stepper({ steps, current, className }: StepperProps) {
  return (
    <ol className={cn("ia-stepper", className)} aria-label="Progress">
      {steps.map((step, index) => {
        const state =
          index < current ? "complete" : index === current ? "current" : "upcoming";
        return (
          <li key={step.id} className={cn("ia-step", `ia-step--${state}`)}>
            <span className="ia-step-index" aria-hidden>
              {state === "complete" ? "✓" : index + 1}
            </span>
            <span className="ia-step-copy">
              <span className="ia-step-label">{step.label}</span>
              {step.description ? (
                <span className="ia-step-description">{step.description}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
