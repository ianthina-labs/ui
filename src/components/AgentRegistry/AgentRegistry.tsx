import { cn } from "../../utils/cn";
import { Button } from "../Button";
import { ChamberMeter } from "../ChamberMeter";
import { FacetIdenticon } from "../FacetIdenticon";

export interface AgentRecord {
  id: string;
  name: string;
  address: string;
  policyLimit: number;
  policySpent: number;
  lastAction?: string;
  status?: "active" | "paused" | "killed";
}

export interface AgentRegistryProps {
  agents: AgentRecord[];
  onKill?: (id: string) => void;
  onSelect?: (id: string) => void;
  className?: string;
}

function shorten(address: string): string {
  if (address.length <= 12) return address;
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

function policyRatio(spent: number, limit: number): number {
  if (!limit || limit <= 0) return 0;
  return Math.max(0, Math.min(1, spent / limit));
}

function AgentIdentity({ agent }: { agent: AgentRecord }) {
  return (
    <>
      <FacetIdenticon address={agent.address} size={28} />
      <span className="ia-agent-registry-identity">
        <span className="ia-agent-registry-name">{agent.name}</span>
        <span className="ia-agent-registry-address">{shorten(agent.address)}</span>
        {agent.lastAction ? (
          <span className="ia-agent-registry-action">{agent.lastAction}</span>
        ) : null}
      </span>
    </>
  );
}

export function AgentRegistry({
  agents,
  onKill,
  onSelect,
  className,
}: AgentRegistryProps) {
  return (
    <div className={cn("ia-agent-registry", className)} role="table" aria-label="Agent registry">
      <div className="ia-agent-registry-head" role="row">
        <span role="columnheader">Agent</span>
        <span role="columnheader">Policy</span>
        <span role="columnheader">Status</span>
        <span role="columnheader" className="ia-agent-registry-actions-head">
          Actions
        </span>
      </div>
      <ul className="ia-agent-registry-list">
        {agents.map((agent) => {
          const status = agent.status ?? "active";
          const ratio = policyRatio(agent.policySpent, agent.policyLimit);
          const killed = status === "killed";

          return (
            <li
              key={agent.id}
              className={cn("ia-agent-registry-row", `ia-agent-registry-row--${status}`)}
            >
              {onSelect ? (
                <button
                  type="button"
                  className="ia-agent-registry-select"
                  onClick={() => onSelect(agent.id)}
                >
                  <AgentIdentity agent={agent} />
                </button>
              ) : (
                <div className="ia-agent-registry-select">
                  <AgentIdentity agent={agent} />
                </div>
              )}

              <div
                className="ia-agent-registry-policy"
                title={`${agent.policySpent} / ${agent.policyLimit}`}
              >
                <ChamberMeter
                  value={ratio}
                  variant="spiral"
                  size={40}
                  chambers={8}
                  label={`${agent.name} policy`}
                />
                <span className="ia-agent-registry-policy-nums">
                  {agent.policySpent}
                  <span aria-hidden>/</span>
                  {agent.policyLimit}
                </span>
              </div>

              <span
                className={cn(
                  "ia-agent-registry-status",
                  `ia-agent-registry-status--${status}`,
                )}
              >
                {status}
              </span>

              <div className="ia-agent-registry-actions">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="ia-agent-registry-kill"
                  disabled={killed || !onKill}
                  onClick={() => onKill?.(agent.id)}
                  aria-label={`Kill ${agent.name}`}
                >
                  Kill
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
