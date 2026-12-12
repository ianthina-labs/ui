import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "../../utils/cn";

export type ToolStepStatus = "pending" | "running" | "done" | "failed" | "awaiting";

export interface ToolStep {
  id: string;
  label: string;
  status: ToolStepStatus;
  durationMs?: number;
  args?: unknown;
  result?: unknown;
  detail?: string;
}

export interface ToolTraceProps {
  steps: ToolStep[];
  className?: string;
}

function formatDuration(ms?: number): string | null {
  if (ms == null || Number.isNaN(ms)) return null;
  if (ms < 1000) return `${Math.round(ms)}ms`;
  return `${(ms / 1000).toFixed(ms < 10_000 ? 1 : 0)}s`;
}

function formatJson(value: unknown): string {
  try {
    return JSON.stringify(value, null, 2) ?? String(value);
  } catch {
    return String(value);
  }
}

function hasExpandablePayload(step: ToolStep): boolean {
  return step.args !== undefined || step.result !== undefined || Boolean(step.detail);
}

export function ToolTrace({ steps, className }: ToolTraceProps) {
  const [openIds, setOpenIds] = React.useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <ol className={cn("ia-tool-trace", className)} aria-label="Tool trace">
      {steps.map((step) => {
        const expandable = hasExpandablePayload(step);
        const expanded = Boolean(openIds[step.id]);
        const duration = formatDuration(step.durationMs);

        return (
          <li
            key={step.id}
            className={cn("ia-tool-trace-step", `ia-tool-trace-step--${step.status}`)}
            data-status={step.status}
          >
            <button
              type="button"
              className="ia-tool-trace-row"
              onClick={expandable ? () => toggle(step.id) : undefined}
              disabled={!expandable}
              aria-expanded={expandable ? expanded : undefined}
            >
              <span
                className={cn("ia-tool-trace-dot", `ia-tool-trace-dot--${step.status}`)}
                aria-hidden
              />
              <span className="ia-tool-trace-label">{step.label}</span>
              <span className="ia-tool-trace-meta">
                {duration ? <span className="ia-tool-trace-time">{duration}</span> : null}
                {expandable ? (
                  <span
                    className={cn(
                      "ia-tool-trace-chevron",
                      expanded && "ia-tool-trace-chevron--open",
                    )}
                    aria-hidden
                  />
                ) : null}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {expandable && expanded ? (
                <motion.div
                  key="body"
                  className="ia-tool-trace-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
                >
                  <div className="ia-tool-trace-body-inner">
                    {step.detail ? (
                      <p className="ia-tool-trace-detail">{step.detail}</p>
                    ) : null}
                    {step.args !== undefined ? (
                      <div className="ia-tool-trace-block">
                        <span className="ia-tool-trace-block-label">args</span>
                        <pre className="ia-tool-trace-json">{formatJson(step.args)}</pre>
                      </div>
                    ) : null}
                    {step.result !== undefined ? (
                      <div className="ia-tool-trace-block">
                        <span className="ia-tool-trace-block-label">result</span>
                        <pre className="ia-tool-trace-json">{formatJson(step.result)}</pre>
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </li>
        );
      })}
    </ol>
  );
}
