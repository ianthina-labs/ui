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
  icon?: string;
  items: NavItem[];
}

export interface ProductInfo {
  id: string;
  name: string;
  path: string;
  description: string;
  status: ProductStatus;
}

export const products: ProductInfo[] = [
  { id: "hub", name: "Hub", path: "/", description: "Product directory and docs entry.", status: "live" },
  { id: "core", name: "Account", path: "/app", description: "Quantum-safe smart accounts.", status: "testnet" },
  { id: "sunset", name: "Sunset", path: "/sunset", description: "Wind-down recovery flows.", status: "testnet" },
  { id: "scan", name: "Scan", path: "/scan", description: "Quantum exposure dashboard.", status: "testnet" },
  { id: "migrate", name: "Migrate", path: "/migrate", description: "ECDSA → hybrid migration.", status: "testnet" },
  { id: "vault", name: "Vault", path: "/vault", description: "Treasury multisig queue.", status: "testnet" },
  { id: "guard", name: "Guard", path: "/guard", description: "AI agent wallet guardrails.", status: "testnet" },
];

export const navigation: NavGroup[] = [
  {
    id: "core",
    label: "Core",
    href: "/app",
    description: "Accounts and keys",
    status: "testnet",
    items: [
      { id: "accounts", label: "Accounts", href: "/app" },
      { id: "keys", label: "Keys", href: "/app/keys" },
    ],
  },
  {
    id: "scan",
    label: "Scan",
    href: "/scan",
    description: "Exposure and audit",
    status: "testnet",
    items: [
      { id: "overview", label: "Overview", href: "/scan" },
      { id: "watchlist", label: "Watchlist", href: "/scan/watchlist" },
      { id: "reports", label: "Reports", href: "/scan/reports" },
      { id: "api", label: "API", href: "/scan/api" },
    ],
  },
  {
    id: "vault",
    label: "Vault",
    href: "/vault",
    description: "Multisig treasury",
    status: "testnet",
    items: [
      { id: "vaults", label: "Vaults", href: "/vault" },
      { id: "queue", label: "Queue", href: "/vault/queue" },
      { id: "signers", label: "Signers", href: "/vault/signers" },
      { id: "policies", label: "Policies", href: "/vault/policies" },
    ],
  },
  {
    id: "guard",
    label: "Guard",
    href: "/guard",
    description: "Agent guardrails",
    status: "testnet",
    items: [
      { id: "accounts", label: "Accounts", href: "/guard" },
      { id: "sessions", label: "Sessions", href: "/guard/sessions" },
      { id: "policies", label: "Policies", href: "/guard/policies" },
      { id: "approvals", label: "Approvals", href: "/guard/approvals" },
      { id: "kill", label: "Kill switch", href: "/guard/kill" },
    ],
  },
  {
    id: "migrate",
    label: "Migrate",
    href: "/migrate",
    description: "Account migration",
    status: "testnet",
    items: [
      { id: "wizard", label: "Wizard", href: "/migrate" },
      { id: "history", label: "History", href: "/migrate/history" },
    ],
  },
  {
    id: "sunset",
    label: "Sunset",
    href: "/sunset",
    description: "Recovery window",
    status: "testnet",
    items: [
      { id: "recovery", label: "Recovery", href: "/sunset" },
      { id: "claims", label: "Claims", href: "/sunset/claims" },
    ],
  },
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
