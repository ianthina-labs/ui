import { cn } from "../../utils/cn";
import { Button, type ButtonProps } from "../Button";

export interface WalletButtonProps extends Omit<ButtonProps, "children"> {
  connected?: boolean;
  address?: string;
  ensName?: string | null;
  chainLabel?: string;
  balanceLabel?: string;
  onConnect?: () => void;
  onOpenAccount?: () => void;
}

function shorten(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

/**
 * RainbowKit-compatible connect control. Wire `onConnect` / `onOpenAccount`
 * to RainbowKit's connect modal / account modal, or use as a styled shell
 * around RainbowKit's ConnectButton.Custom render prop.
 */
export function WalletButton({
  connected,
  address,
  ensName,
  chainLabel = "Monad",
  balanceLabel,
  onConnect,
  onOpenAccount,
  className,
  ...props
}: WalletButtonProps) {
  if (!connected || !address) {
    return (
      <Button
        className={cn("ia-wallet-button", className)}
        onClick={onConnect}
        {...props}
      >
        Connect Wallet
      </Button>
    );
  }

  return (
    <div className={cn("ia-wallet-connected", className)}>
      {balanceLabel ? <span className="ia-wallet-balance">{balanceLabel}</span> : null}
      <Button variant="secondary" size="md" onClick={onOpenAccount} {...props}>
        <span className="ia-wallet-chain">{chainLabel}</span>
        <span className="ia-wallet-addr">{ensName || shorten(address)}</span>
      </Button>
    </div>
  );
}
