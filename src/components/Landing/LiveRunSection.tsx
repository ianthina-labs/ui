import * as React from "react";
import { cn } from "../../utils/cn";
import { ToolTrace, type ToolStep } from "../ToolTrace";
import { ChamberMeter } from "../ChamberMeter";
import { LiveShell } from "../LiveShell";
import { AgentSnippet } from "../AgentSnippet";
import { Badge } from "../Badge";
import { Button } from "../Button";
import { usePrefersReducedMotion } from "../../motion/hooks";

export interface LiveRunSectionProps extends React.HTMLAttributes<HTMLElement> {
  intent?: string;
  /** Loop the tool run when complete. Default true. */
  loop?: boolean;
  onApprove?: () => void;
}

const BASE_STEPS: ToolStep[] = [
  { id: "1", label: "resolve ENS", status: "pending" },
  { id: "2", label: "scan EOAs", status: "pending" },
  { id: "3", label: "score hybrid gap", status: "pending" },
  { id: "4", label: "draft migrate plan", status: "pending" },
];

/**
 * Dark instrument panel embedded in the light landing —
 * streaming ToolTrace + chamber seal + Approve.
 */
export function LiveRunSection({
  intent = "scan vitalik.eth",
  loop = true,
  onApprove,
  className,
  ...props
}: LiveRunSectionProps) {
  const reduced = usePrefersReducedMotion();
  const [steps, setSteps] = React.useState<ToolStep[]>(BASE_STEPS);
  const [progress, setProgress] = React.useState(0.08);
  const [cycle, setCycle] = React.useState(0);

  React.useEffect(() => {
    if (reduced) {
      setSteps([
        { id: "1", label: "resolve ENS", status: "done", durationMs: 180 },
        {
          id: "2",
          label: "scan EOAs",
          status: "done",
          durationMs: 940,
          result: { ecdsa: 0.71, accounts: 4 },
        },
        { id: "3", label: "score hybrid gap", status: "done", durationMs: 420, result: { gap: 0.59 } },
        {
          id: "4",
          label: "draft migrate plan",
          status: "done",
          durationMs: 610,
          result: { planId: "mig-0x9f" },
        },
      ]);
      setProgress(1);
      return;
    }

    setSteps(BASE_STEPS.map((s) => ({ ...s })));
    setProgress(0.08);

    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, ms));
    };

    at(400, () => {
      setSteps((s) =>
        s.map((step) => (step.id === "1" ? { ...step, status: "running" } : step)),
      );
      setProgress(0.18);
    });
    at(1100, () => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "1"
            ? { ...step, status: "done", durationMs: 180, args: { name: "vitalik.eth" } }
            : step.id === "2"
              ? { ...step, status: "running", detail: "4 accounts · ECDSA share" }
              : step,
        ),
      );
      setProgress(0.38);
    });
    at(2200, () => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "2"
            ? {
                ...step,
                status: "done",
                durationMs: 940,
                result: { ecdsa: 0.71, accounts: 4 },
              }
            : step.id === "3"
              ? { ...step, status: "running" }
              : step,
        ),
      );
      setProgress(0.58);
    });
    at(3000, () => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "3"
            ? { ...step, status: "done", durationMs: 420, result: { gap: 0.59 } }
            : step.id === "4"
              ? { ...step, status: "running", detail: "3 wallets → hybrid" }
              : step,
        ),
      );
      setProgress(0.82);
    });
    at(4200, () => {
      setSteps((s) =>
        s.map((step) =>
          step.id === "4"
            ? {
                ...step,
                status: "done",
                durationMs: 610,
                result: { planId: "mig-0x9f" },
              }
            : step,
        ),
      );
      setProgress(1);
    });
    if (loop) {
      at(7000, () => setCycle((c) => c + 1));
    }

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [cycle, loop, reduced]);

  const phase =
    progress >= 1 ? "plan ready" : progress >= 0.82 ? "drafting" : progress >= 0.58 ? "scoring" : "scanning";
  const ready = progress >= 1;

  return (
    <section className={cn("ia-live-run", className)} aria-label="Live agent run" {...props}>
      <div className="ia-live-run-panel">
        <header className="ia-live-run-head">
          <div>
            <div className="ia-live-run-kicker ia-mono">Active run</div>
            <h2 className="ia-live-run-title">{intent}</h2>
          </div>
          <Badge tone="accent">{phase}</Badge>
        </header>

        <div className="ia-live-run-body">
          <div className="ia-live-run-trace">
            <p className="ia-live-run-sub">
              Tool steps stream as the agent works. Approve when the migrate plan seals.
            </p>
            <ToolTrace steps={steps} />
            <AgentSnippet
              language="mcp"
              title="agent twin"
              code={`tools.call("scan.ens", {\n  name: "vitalik.eth",\n  chain: "monad-testnet"\n})`}
            />
          </div>

          <aside className="ia-live-run-seal">
            <div className="ia-live-run-seal-head ia-mono">
              <span>Seal</span>
              <span>{Math.round(progress * 100)}%</span>
            </div>
            <LiveShell
              size={140}
              progress={progress}
              state={ready ? "success" : "working"}
            />
            <ChamberMeter value={progress} size={56} label="chamber fill" />
            <div className="ia-live-run-seal-meta ia-mono">
              chambers {Math.round(progress * 11)} / 11
              <br />
              {ready ? "plan ready for approve" : "filling under active tools"}
            </div>
            <Button
              variant="primary"
              disabled={!ready}
              onClick={onApprove}
              className="ia-live-run-approve"
            >
              {ready ? "Approve migrate plan" : "Waiting on tools…"}
            </Button>
          </aside>
        </div>
      </div>
    </section>
  );
}
