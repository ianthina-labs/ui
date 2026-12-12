import * as React from "react";
import { cn } from "../../utils/cn";

export interface LandingHowStep {
  n: string;
  title: string;
  body: string;
}

export interface LandingHowItWorksProps extends React.HTMLAttributes<HTMLElement> {
  steps?: LandingHowStep[];
  title?: string;
}

const DEFAULT_STEPS: LandingHowStep[] = [
  {
    n: "01",
    title: "Scan",
    body: "Inventory accounts by signature scheme — ECDSA, hybrid, or ML-DSA — and measure exposure.",
  },
  {
    n: "02",
    title: "Plan",
    body: "An agent drafts a migrate plan with cost, risk, and gas. You review before anything signs.",
  },
  {
    n: "03",
    title: "Approve",
    body: "Simulate freely, then Approve & sign seals the hybrid upgrade (ECDSA + ML-DSA-44).",
  },
  {
    n: "04",
    title: "Operate",
    body: "Vault, Guard, and Sunset run under hybrid attestation — agents as first-class users.",
  },
];

/**
 * Four numbered Swiss steps — How it works.
 */
export function LandingHowItWorks({
  steps = DEFAULT_STEPS,
  title = "How it works",
  className,
  ...props
}: LandingHowItWorksProps) {
  return (
    <section className={cn("ia-landing-how", className)} {...props}>
      <div className="ia-landing-how-head">
        <div className="ia-mono ia-landing-how-kicker">Schematic</div>
        <h2>{title}</h2>
      </div>
      <ol className="ia-landing-how-list">
        {steps.map((s) => (
          <li key={s.n} className="ia-landing-how-step">
            <span className="ia-landing-how-n ia-mono">{s.n}</span>
            <div>
              <div className="ia-landing-how-title">{s.title}</div>
              <p className="ia-landing-how-body">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
