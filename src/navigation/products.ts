export type ProductStatus = "live" | "testnet" | "soon";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  href: string;
  description: string;
  status: ProductStatus;
  icon: "account" | "scan" | "vault" | "guard" | "migrate" | "sunset";
  items: NavItem[];
}

export interface ProductInfo {
  id: string;
  name: string;
  path: string;
  description: string;
  status: ProductStatus;
  primitive: string;
  metric?: string;
}

export const hubFacts = {
  chainId: 10143,
  chainName: "Monad Testnet",
  mldsa: "ML-DSA-44",
  fips: "FIPS 204",
  mldsaPkBytes: 1312,
  mldsaSigBytes: 2420,
  hybrid: "ECDSA + ML-DSA-44",
} as const;

export const products: ProductInfo[] = [
  { id: "core", name: "Account", path: "/app", description: "Quantum-safe smart accounts on Monad.", status: "testnet", primitive: "ECDSA + ML-DSA-44", metric: "hybrid attest" },
  { id: "sunset", name: "Sunset", path: "/sunset", description: "Timed recovery and wind-down flows.", status: "testnet", primitive: "Recovery window", metric: "deadline clock" },
  { id: "scan", name: "Scan", path: "/scan", description: "Quantum exposure and scheme audit.", status: "testnet", primitive: "Scheme inventory", metric: "exposure index" },
  { id: "migrate", name: "Migrate", path: "/migrate", description: "ECDSA → hybrid account migration.", status: "testnet", primitive: "Hybrid attestation", metric: "batch readiness" },
  { id: "vault", name: "Vault", path: "/vault", description: "Treasury multisig proposal queue.", status: "testnet", primitive: "m-of-n + hybrid", metric: "queue depth" },
  { id: "guard", name: "Guard", path: "/guard", description: "AI agent wallet policy and approvals.", status: "testnet", primitive: "Policy risk", metric: "pending approvals" },
];

export const navigation: NavGroup[] = [
  { id: "core", label: "Account", href: "/app", description: "Accounts and keys", status: "testnet", icon: "account", items: [
    { id: "accounts", label: "Accounts", href: "/app" },
    { id: "keys", label: "Keys", href: "/app/keys" },
  ]},
  { id: "scan", label: "Scan", href: "/scan", description: "Exposure and audit", status: "testnet", icon: "scan", items: [
    { id: "overview", label: "Overview", href: "/scan" },
    { id: "watchlist", label: "Watchlist", href: "/scan/watchlist" },
    { id: "reports", label: "Reports", href: "/scan/reports" },
    { id: "api", label: "API", href: "/scan/api" },
  ]},
  { id: "vault", label: "Vault", href: "/vault", description: "Multisig treasury", status: "testnet", icon: "vault", items: [
    { id: "vaults", label: "Vaults", href: "/vault" },
    { id: "queue", label: "Queue", href: "/vault/queue" },
    { id: "signers", label: "Signers", href: "/vault/signers" },
    { id: "policies", label: "Policies", href: "/vault/policies" },
  ]},
  { id: "guard", label: "Guard", href: "/guard", description: "Agent guardrails", status: "testnet", icon: "guard", items: [
    { id: "accounts", label: "Accounts", href: "/guard" },
    { id: "sessions", label: "Sessions", href: "/guard/sessions" },
    { id: "policies", label: "Policies", href: "/guard/policies" },
    { id: "approvals", label: "Approvals", href: "/guard/approvals" },
    { id: "kill", label: "Kill switch", href: "/guard/kill" },
  ]},
  { id: "migrate", label: "Migrate", href: "/migrate", description: "Account migration", status: "testnet", icon: "migrate", items: [
    { id: "wizard", label: "Wizard", href: "/migrate" },
    { id: "history", label: "History", href: "/migrate/history" },
  ]},
  { id: "sunset", label: "Sunset", href: "/sunset", description: "Recovery window", status: "testnet", icon: "sunset", items: [
    { id: "recovery", label: "Recovery", href: "/sunset" },
    { id: "claims", label: "Claims", href: "/sunset/claims" },
  ]},
];

export const footerNav: NavItem[] = [
  { id: "docs", label: "Docs", href: "https://docs.ianthina.xyz" },
  { id: "github", label: "GitHub", href: "https://github.com/ianthina-labs" },
  { id: "settings", label: "Settings", href: "/settings" },
];

export function findNavByPath(pathname: string): { group?: NavGroup; item?: NavItem } {
  for (const group of navigation) {
    for (const item of group.items) {
      if (item.href === pathname) return { group, item };
    }
    if (group.href === pathname) return { group, item: group.items[0] };
  }
  return {};
}
