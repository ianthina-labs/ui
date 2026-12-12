import * as React from "react";
import { cn } from "../../utils/cn";
import { Badge } from "../Badge";
import { Spinner } from "../Progress";

export type TxStatusValue =
  | "idle"
  | "pending"
  | "confirming"
  | "success"
  | "reverted"
  | "failed";

const map: Record<
  TxStatusValue,
  { label: string; tone: "neutral" | "info" | "success" | "danger" | "warning" }
> = {
  idle: { label: "Ready", tone: "neutral" },
  pending: { label: "Pending", tone: "info" },
  confirming: { label: "Confirming", tone: "warning" },
  success: { label: "Confirmed", tone: "success" },
  reverted: { label: "Reverted", tone: "danger" },
  failed: { label: "Failed", tone: "danger" },
};

export interface TxStatusProps extends React.HTMLAttributes<HTMLDivElement> {
  status: TxStatusValue;
  hash?: string;
  explorerUrl?: string;
}

export function TxStatus({ status, hash, explorerUrl, className, ...props }: TxStatusProps) {
  const meta = map[status];
  const busy = status === "pending" || status === "confirming";
  return (
    <div className={cn("ia-tx-status", className)} {...props}>
      {busy ? <Spinner size="sm" label={meta.label} /> : null}
      <Badge tone={meta.tone}>{meta.label}</Badge>
      {hash ? (
        explorerUrl ? (
          <a className="ia-tx-hash" href={explorerUrl} target="_blank" rel="noreferrer">
            {hash.slice(0, 10)}…
          </a>
        ) : (
          <span className="ia-tx-hash">{hash.slice(0, 10)}…</span>
        )
      ) : null}
    </div>
  );
}
