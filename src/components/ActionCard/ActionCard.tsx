import * as React from "react";
import { cn } from "../../utils/cn";
import { Badge } from "../Badge";
import { Button } from "../Button";

export type ActionCardStatus = "pending" | "ready" | "running" | "done" | "failed";

export interface ActionCardProps {
  title: string;
  description?: string;
  status?: ActionCardStatus;
  onSimulate?: () => void;
  onApprove?: () => void;
  onEdit?: () => void;
  simulating?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const STATUS_TONE: Record<
  ActionCardStatus,
  "neutral" | "accent" | "info" | "success" | "danger"
> = {
  pending: "neutral",
  ready: "accent",
  running: "info",
  done: "success",
  failed: "danger",
};

const STATUS_LABEL: Record<ActionCardStatus, string> = {
  pending: "Pending",
  ready: "Ready",
  running: "Running",
  done: "Done",
  failed: "Failed",
};

export function ActionCard({
  title,
  description,
  status = "pending",
  onSimulate,
  onApprove,
  onEdit,
  simulating = false,
  className,
  children,
}: ActionCardProps) {
  const busy = status === "running" || simulating;
  const locked = status === "done" || status === "failed";

  return (
    <article className={cn("ia-action", `ia-action--${status}`, className)}>
      <header className="ia-action-header">
        <div className="ia-action-heading">
          <h4 className="ia-action-title">{title}</h4>
          {description ? <p className="ia-action-desc">{description}</p> : null}
        </div>
        <Badge tone={STATUS_TONE[status]} className="ia-action-status">
          {STATUS_LABEL[status]}
        </Badge>
      </header>

      {children ? <div className="ia-action-body">{children}</div> : null}

      <div className="ia-action-actions">
        {onEdit ? (
          <Button type="button" variant="ghost" size="sm" onClick={onEdit} disabled={busy}>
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
            disabled={locked || status === "running"}
          >
            Simulate
          </Button>
        ) : null}
        {onApprove ? (
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onApprove}
            disabled={busy || status === "pending" || locked}
          >
            Approve &amp; sign
          </Button>
        ) : null}
      </div>
    </article>
  );
}
