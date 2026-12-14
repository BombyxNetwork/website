export const sites = {
  privacy: "/privacy",
  whitepaper: "/whitepaper",
  ecosystem: process.env.NEXT_PUBLIC_ECOSYSTEM_URL || "http://127.0.0.1:3001",
  docs: process.env.NEXT_PUBLIC_DOCS_URL || "https://docs.bombyx.network",
  explorer: process.env.NEXT_PUBLIC_EXPLORER_URL || "https://explorer.devnet.bombyx.network",
  wallet: process.env.NEXT_PUBLIC_WALLET_URL || "http://127.0.0.1:3005",
  console: process.env.NEXT_PUBLIC_CONSOLE_URL || "http://127.0.0.1:3006",
  provider: process.env.NEXT_PUBLIC_PROVIDER_URL || "http://127.0.0.1:3007",
  faucet: process.env.NEXT_PUBLIC_FAUCET_URL || "http://127.0.0.1:3008",
  status: process.env.NEXT_PUBLIC_STATUS_URL || "http://127.0.0.1:3009",
  developers: process.env.NEXT_PUBLIC_DEVELOPERS_URL || "http://127.0.0.1:3010",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/BombyxNetwork",
  x: process.env.NEXT_PUBLIC_X_URL || "https://x.com/bombyxnet",
};

export const newTab = { target: "_blank", rel: "noopener noreferrer" };

export function siteLink(name: keyof typeof sites) {
  return ["docs", "whitepaper", "x", "github", "privacy"].includes(name)
    ? { href: sites[name], ...newTab }
    : { href: "/building" };
}

export const quickstart = sites.docs.replace(/\/$/, "") + "/guides/quickstart";
