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
  /** Lucide icon name key — resolved in SideNav */
  icon: "shield" | "radar" | "vault" | "bot" | "arrow-right-left" | "sunset";
  items: NavItem[];
}

export interface ProductInfo {
  id: string;
  name: string;
  path: string;
  description: string;
  status: ProductStatus;
  /** Cryptographic / protocol primitive this product centers on */
  primitive: string;
}

/** Published / standards facts used on the hub landing (no invented metrics). */
export const hubFacts = {
  chainId: 10143,
  chainName: "Monad Testnet",
  mldsa: "ML-DSA-44",
  fips: "FIPS 204",
  /** ML-DSA-44 (Dilithium2) sizes from FIPS 204 */
  mldsaPkBytes: 1312,
  mldsaSigBytes: 2420,
  ecdsaCurve: "secp256k1",
  hybrid: "ECDSA + ML-DSA-44",
  productsLive: 1,
  productsTestnet: 6,
} as const;

export const products: ProductInfo[] = [
  {
    id: "hub",
    name: "Hub",
    path: "/",
    description: "Product directory and shared shell.",
    status: "live",
    primitive: "—",
  },
  {
    id: "core",
    name: "Account",
    path: "/app",
    description: "Quantum-safe smart accounts on Monad.",
    status: "testnet",
    primitive: "ECDSA + ML-DSA-44",
  },
  {
    id: "sunset",
    name: "Sunset",
    path: "/sunset",
    description: "Timed recovery and wind-down flows.",
    status: "testnet",
    primitive: "Recovery window",
  },
  {
    id: "scan",
    name: "Scan",
    path: "/scan",
    description: "Quantum exposure and scheme audit.",
    status: "testnet",
    primitive: "Scheme inventory",
  },
  {
    id: "migrate",
    name: "Migrate",
    path: "/migrate",
    description: "ECDSA → hybrid account migration.",
    status: "testnet",
    primitive: "Hybrid attestation",
  },
  {
    id: "vault",
    name: "Vault",
    path: "/vault",
    description: "Treasury multisig proposal queue.",
    status: "testnet",
    primitive: "m-of-n + hybrid",
  },
  {
    id: "guard",
    name: "Guard",
    path: "/guard",
    description: "AI agent wallet policy and approvals.",
    status: "testnet",
    primitive: "Policy risk",
  },
];

export const navigation: NavGroup[] = [
  {
    id: "core",
    label: "Account",
    href: "/app",
    description: "Accounts and keys",
    status: "testnet",
    icon: "shield",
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
    icon: "radar",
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
    icon: "vault",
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
    icon: "bot",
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
    icon: "arrow-right-left",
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
    icon: "sunset",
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

export const howItWorks = [
  {
    n: "01",
    title: "Inventory",
    body: "Scan maps EOAs and contracts by signature scheme (ECDSA, hybrid, ML-DSA).",
  },
  {
    n: "02",
    title: "Migrate",
    body: "Migrate wraps secp256k1 with ML-DSA-44 (FIPS 204) into a hybrid smart account.",
  },
  {
    n: "03",
    title: "Operate",
    body: "Vault and Guard sign and approve under hybrid attestation on Monad.",
  },
  {
    n: "04",
    title: "Recover",
    body: "Sunset opens a timed recovery window if primary keys are lost or compromised.",
  },
] as const;

export function findNavByPath(pathname: string): { group?: NavGroup; item?: NavItem } {
  for (const group of navigation) {
    for (const item of group.items) {
      if (item.href === pathname) return { group, item };
    }
    if (group.href === pathname) return { group, item: group.items[0] };
  }
  return {};
}
