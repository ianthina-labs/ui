import * as React from "react";
import { cn } from "../../utils/cn";
import { Button, type ButtonProps } from "../Button";

function shorten(address: string) {
  return `${address.slice(0, 6)}…${address.slice(-4)}`;
}

export interface WalletButtonUIProps extends Omit<ButtonProps, "children"> {
  connected?: boolean;
  address?: string;
  displayName?: string;
  chainLabel?: string;
  balanceLabel?: string;
  onConnect?: () => void;
  onOpenAccount?: () => void;
  onOpenChain?: () => void;
}

/** Presentational wallet control — usable without wagmi / RainbowKit. */
export function WalletButtonUI({
  connected,
  address,
  displayName,
  chainLabel = "Monad",
  balanceLabel,
  onConnect,
  onOpenAccount,
  onOpenChain,
  className,
  ...props
}: WalletButtonUIProps) {
  if (!connected || !address) {
    return (
      <Button className={cn("ia-wallet-button", className)} onClick={onConnect} {...props}>
        Connect
      </Button>
    );
  }

  return (
    <div className={cn("ia-wallet-connected", className)}>
      {balanceLabel ? <span className="ia-wallet-balance">{balanceLabel}</span> : null}
      <Button
        variant="secondary"
        size="sm"
        type="button"
        onClick={onOpenChain ?? onOpenAccount}
      >
        <span className="ia-wallet-chain">{chainLabel}</span>
      </Button>
      <Button variant="secondary" size="sm" onClick={onOpenAccount} {...props}>
        <span className="ia-wallet-addr">{displayName || shorten(address)}</span>
      </Button>
    </div>
  );
}

type WalletButtonProps = Omit<
  WalletButtonUIProps,
  | "connected"
  | "address"
  | "onConnect"
  | "onOpenAccount"
  | "onOpenChain"
  | "displayName"
  | "balanceLabel"
> & { chainLabel?: string };

/**
 * RainbowKit `ConnectButton.Custom` wrapper (dynamic import).
 * Peer `@rainbow-me/rainbowkit` is required only when this component mounts.
 */
export function WalletButton({
  chainLabel = "Monad",
  className,
  ...buttonProps
}: WalletButtonProps) {
  const [node, setNode] = React.useState<React.ReactNode>(
    <Button size="sm" variant="secondary" disabled className={className}>
      …
    </Button>,
  );

  React.useEffect(() => {
    let cancelled = false;
    void import("@rainbow-me/rainbowkit")
      .then(({ ConnectButton }) => {
        if (cancelled) return;
        setNode(
          <ConnectButton.Custom>
            {({
              account,
              chain,
              openAccountModal,
              openChainModal,
              openConnectModal,
              mounted,
            }) => {
              if (!mounted) {
                return (
                  <Button size="sm" variant="secondary" disabled className={className}>
                    …
                  </Button>
                );
              }
              return (
                <WalletButtonUI
                  {...buttonProps}
                  className={className}
                  connected={Boolean(account)}
                  address={account?.address}
                  displayName={account?.displayName}
                  balanceLabel={account?.displayBalance}
                  chainLabel={chain?.name ?? chainLabel}
                  onConnect={openConnectModal}
                  onOpenAccount={openAccountModal}
                  onOpenChain={openChainModal}
                />
              );
            }}
          </ConnectButton.Custom>,
        );
      })
      .catch(() => {
        if (cancelled) return;
        setNode(
          <WalletButtonUI
            {...buttonProps}
            className={className}
            chainLabel={chainLabel}
            onConnect={() => {
              console.warn(
                "@ianthina/ui: install @rainbow-me/rainbowkit to use <WalletButton />",
              );
            }}
          />,
        );
      });
    return () => {
      cancelled = true;
    };
    // Presentational props only — avoid re-importing on every render object identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps -- buttonProps spread is stable enough for mount
  }, [chainLabel, className]);

  return <>{node}</>;
}
