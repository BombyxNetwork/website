export const sites = {
  privacy: "/privacy",
  download: "/download",
  whitepaper: "/whitepaper",
  ecosystem: process.env.NEXT_PUBLIC_ECOSYSTEM_URL || "https://ecosystem.bombyx.network",
  docs: process.env.NEXT_PUBLIC_DOCS_URL || "https://docs.bombyx.network",
  explorer: process.env.NEXT_PUBLIC_EXPLORER_URL || "https://explorer.devnet.bombyx.network",
  mine: process.env.NEXT_PUBLIC_MINE_URL || "https://mine.devnet.bombyx.network",
  wallet: process.env.NEXT_PUBLIC_WALLET_URL || "https://wallet.devnet.bombyx.network",
  console: process.env.NEXT_PUBLIC_CONSOLE_URL || "https://console.devnet.bombyx.network",
  provider: process.env.NEXT_PUBLIC_PROVIDER_URL || "https://provider.devnet.bombyx.network",
  faucet: process.env.NEXT_PUBLIC_FAUCET_URL || "https://faucet.devnet.bombyx.network",
  status: process.env.NEXT_PUBLIC_STATUS_URL || "https://status.devnet.bombyx.network",
  developers: process.env.NEXT_PUBLIC_DEVELOPERS_URL || "https://developers.bombyx.network",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/BombyxNetwork",
  androidApk:
    process.env.NEXT_PUBLIC_ANDROID_APK_URL ||
    "https://github.com/BombyxNetwork/mining/releases/download/mobile-v0.1.2/Bombyx-v0.1.2-android-arm64.apk",
  androidRelease:
    process.env.NEXT_PUBLIC_ANDROID_RELEASE_URL ||
    "https://github.com/BombyxNetwork/mining/releases/tag/mobile-v0.1.2",
  iosTestFlight:
    process.env.NEXT_PUBLIC_IOS_TESTFLIGHT_URL || "https://mine.devnet.bombyx.network",
  x: process.env.NEXT_PUBLIC_X_URL || "https://x.com/bombyxnet",
  discord: process.env.NEXT_PUBLIC_DISCORD_URL || "https://discord.gg/DXY59GGCNB",
};

export const newTab = { target: "_blank", rel: "noopener noreferrer" };

export function siteLink(name: keyof typeof sites) {
  const target = sites[name];
  if (target.startsWith("/")) return { href: target };
  return { href: target, ...newTab };
}

export const publicDevnet = sites.docs.replace(/\/$/, "") + "/guides/public-devnet";
