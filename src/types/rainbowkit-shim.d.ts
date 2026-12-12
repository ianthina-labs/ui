declare module "@rainbow-me/rainbowkit" {
  import type * as React from "react";

  export type ConnectButtonRendererProps = {
    account?: { address: string; displayName: string; displayBalance?: string };
    chain?: { id: number; name?: string; unsupported?: boolean; hasIcon?: boolean; iconUrl?: string; iconBackground?: string };
    openAccountModal: () => void;
    openChainModal: () => void;
    openConnectModal: () => void;
    authenticationStatus?: "loading" | "unauthenticated" | "authenticated";
    mounted: boolean;
  };

  export const ConnectButton: {
    Custom: React.FC<{
      children: (props: ConnectButtonRendererProps) => React.ReactNode;
    }>;
  };
}
