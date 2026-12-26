import type { Metadata } from "next";
import { siteMetadata, socialImage } from "@/lib/seo";

const title = "Bombyx White Paper";
const description = "How Bombyx turns integer AI inference into hardware-neutral proof of useful work with post-quantum authorization.";
const images = [{ ...socialImage, url: "/og/whitepaper.png", alt: title }];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/whitepaper" },
  openGraph: { ...siteMetadata.openGraph, title, description, url: "/whitepaper", images },
  twitter: { ...siteMetadata.twitter, title, description, images },
};

export default function WhitePaper() {
  return (
    <main className="flex h-dvh flex-col">
      <header className="flex items-center gap-4 px-5 py-4 text-sm sm:px-8">
        <a href="/" className="brand-icon" aria-label="Bombyx home" />
        <h1 className="flex-1 text-balance font-medium sm:text-base">{title}</h1>
        <a className="whitespace-nowrap" href="/whitepaper.pdf" type="application/pdf">Open PDF ↗</a>
      </header>
      <iframe className="w-full flex-1 pointer-coarse:hidden" title={title} src="/whitepaper.pdf" />
      <div className="hidden flex-1 flex-col justify-center gap-6 px-6 pb-16 pointer-coarse:flex">
        <p className="max-w-md text-pretty text-lg leading-relaxed text-(--silk)">{description}</p>
        <a href="/whitepaper.pdf" type="application/pdf" className="self-start">Read the PDF ↗</a>
      </div>
    </main>
  );
}
