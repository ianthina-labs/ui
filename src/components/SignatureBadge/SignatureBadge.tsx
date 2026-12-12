import * as React from "react";
import { cn } from "../../utils/cn";
import { Badge } from "../Badge";
import { Tooltip } from "../Tooltip";

export type SignatureState = "verified" | "attested" | "pending" | "invalid";

export interface SignatureBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  state?: SignatureState;
  ecdsa?: boolean;
  mldsa?: boolean;
}

const labels: Record<SignatureState, string> = {
  verified: "Hybrid verified",
  attested: "Attested",
  pending: "Awaiting signatures",
  invalid: "Invalid",
};

export function SignatureBadge({
  state = "verified",
  ecdsa = true,
  mldsa = true,
  className,
  ...props
}: SignatureBadgeProps) {
  const tone =
    state === "verified"
      ? "success"
      : state === "attested"
        ? "info"
        : state === "pending"
          ? "warning"
          : "danger";

  return (
    <div className={cn("ia-sig-badge", className)} {...props}>
      <Tooltip content="Hybrid ECDSA + ML-DSA (Dilithium) signature scheme">
        <Badge tone={tone}>{labels[state]}</Badge>
      </Tooltip>
      <div className="ia-sig-parts" aria-label="Signature parts">
        <span className={cn("ia-sig-chip", ecdsa && "ia-sig-chip--on")}>ECDSA</span>
        <span className={cn("ia-sig-chip", mldsa && "ia-sig-chip--on")}>ML-DSA</span>
      </div>
    </div>
  );
}
