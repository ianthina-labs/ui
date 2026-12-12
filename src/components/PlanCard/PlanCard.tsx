import * as React from "react";
import { cn } from "../../utils/cn";
import { Button } from "../Button";
import { ChamberMeter } from "../ChamberMeter";

export interface PlanCardProps {
  title: string;
  summary?: string;
  beforeScore?: number;
  afterScore?: number;
  costLabel?: string;
  riskLabel?: string;
  gasLabel?: string;
  children?: React.ReactNode;
  onSimulate?: () => void;
  onApprove?: () => void;
  onEdit?: () => void;
  simulating?: boolean;
  className?: string;
  footer?: React.ReactNode;
}

export function PlanCard({
  title,
  summary,
  beforeScore,
  afterScore,
  costLabel,
  riskLabel,
  gasLabel,
  children,
  onSimulate,
  onApprove,
  onEdit,
  simulating = false,
  className,
  footer,
}: PlanCardProps) {
  const showPosture = beforeScore != null || afterScore != null;
  const metaItems = [
    costLabel ? { key: "cost", label: "Cost", value: costLabel } : null,
    riskLabel ? { key: "risk", label: "Risk", value: riskLabel } : null,
    gasLabel ? { key: "gas", label: "Gas", value: gasLabel } : null,
  ].filter(Boolean) as { key: string; label: string; value: string }[];
  const showMeta = metaItems.length > 0;
  const showActions = Boolean(onSimulate || onApprove || onEdit);

  return (
    <article className={cn("ia-plan", className)}>
      <header className="ia-plan-header">
        <div className="ia-plan-heading">
          <h3 className="ia-plan-title">{title}</h3>
          {summary ? <p className="ia-plan-summary">{summary}</p> : null}
        </div>
        {showPosture ? (
          <div className="ia-plan-posture" aria-label="Security posture">
            <div className="ia-plan-posture-col">
              <span className="ia-plan-posture-label">Before</span>
              {beforeScore != null ? (
                <>
                  <ChamberMeter score={beforeScore} size={44} variant="spiral" label="Before" />
                  <span className="ia-plan-posture-score ia-mono">{Math.round(beforeScore)}</span>
                </>
              ) : (
                <span className="ia-plan-posture-score ia-mono">—</span>
              )}
            </div>
            <span className="ia-plan-posture-arrow" aria-hidden>
              →
            </span>
            <div className="ia-plan-posture-col">
              <span className="ia-plan-posture-label">After</span>
              {afterScore != null ? (
                <>
                  <ChamberMeter score={afterScore} size={44} variant="spiral" label="After" />
                  <span className="ia-plan-posture-score ia-mono">{Math.round(afterScore)}</span>
                </>
              ) : (
                <span className="ia-plan-posture-score ia-mono">—</span>
              )}
            </div>
          </div>
        ) : null}
      </header>

      {showMeta ? (
        <dl
          className="ia-plan-meta"
          style={{ ["--ia-plan-meta-cols" as string]: String(metaItems.length) }}
        >
          {metaItems.map((item) => (
            <div key={item.key} className="ia-plan-meta-item">
              <dt>{item.label}</dt>
              <dd className="ia-mono">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}

      {children ? <div className="ia-plan-steps">{children}</div> : null}

      {showActions || footer ? (
        <footer className="ia-plan-footer">
          {footer}
          {showActions ? (
            <div className="ia-plan-actions">
              {onEdit ? (
                <Button type="button" variant="ghost" size="sm" onClick={onEdit}>
                  Edit
                </Button>
              ) : null}
              {onSimulate ? (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={onSimulate}
                  loading={simulating}
                >
                  Simulate
                </Button>
              ) : null}
              {onApprove ? (
                <Button type="button" variant="primary" size="sm" onClick={onApprove}>
                  Approve &amp; sign
                </Button>
              ) : null}
            </div>
          ) : null}
        </footer>
      ) : null}
    </article>
  );
}
