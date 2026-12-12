import * as React from "react";
import { cn } from "../../utils/cn";
import { Tooltip } from "../Tooltip";

function shorten(address: string, chars = 4) {
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars + 2)}…${address.slice(-chars)}`;
}

export interface AddressPillProps extends React.HTMLAttributes<HTMLDivElement> {
  address: string;
  ensName?: string | null;
  explorerUrl?: string;
  showCopy?: boolean;
}

export function AddressPill({
  address,
  ensName,
  explorerUrl,
  showCopy = true,
  className,
  ...props
}: AddressPillProps) {
  const [copied, setCopied] = React.useState(false);
  const label = ensName || shorten(address);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className={cn("ia-address-pill", className)} {...props}>
      <span className="ia-address-avatar" aria-hidden />
      <Tooltip content={address}>
        <span className="ia-address-label">{label}</span>
      </Tooltip>
      {showCopy ? (
        <button
          type="button"
          className="ia-address-action"
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy address"}
        >
          {copied ? "✓" : "⧉"}
        </button>
      ) : null}
      {explorerUrl ? (
        <a
          className="ia-address-action"
          href={explorerUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="View on explorer"
        >
          ↗
        </a>
      ) : null}
    </div>
  );
}
