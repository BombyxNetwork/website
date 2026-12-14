import type { Viewport } from "next";
import "./globals.css";

export { homeMetadata as metadata } from "@/lib/seo";

export const viewport: Viewport = { themeColor: "#0A0A0B" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><head><link rel="mask-icon" href="/icons/safari-pinned-tab.svg" color="#000000" /></head><body>{children}</body></html>;
}
