import type { Metadata } from 'next';
import { sites } from './sites';

export const siteUrl = new URL(process.env.NEXT_PUBLIC_HOME_URL || 'https://bombyx.network');
export const siteName = "Bombyx";
export const siteTitle = "Bombyx \u2014 Post-quantum blockchain for useful AI work";
export const siteDescription = "Bombyx turns AI inference into useful proof of work, secured by post-quantum cryptography. Build, compute, and explore a blockchain powered by useful work.";
export const siteKeywords = ["Bombyx", "BOMX", "post-quantum blockchain", "proof of useful work", "AI inference", "ML-DSA", "decentralized compute"];
export const socialImage = { url: '/og.png', width: 1200, height: 630, type: 'image/png', alt: "Bombyx \u2014 Work, transformed." };

const xHandle = sites.x.match(/^https:\/\/x\.com\/(\w+)\/?$/)?.[1];

export const siteMetadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: siteName,
  title: { default: siteTitle, template: `%s — ${siteName}` },
  description: siteDescription,
  keywords: siteKeywords,
  creator: 'Bombyx', publisher: 'Bombyx',
  category: 'technology',
  manifest: '/manifest.webmanifest',
  appleWebApp: { title: siteName, capable: false },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { type: 'website', siteName, title: siteTitle, description: siteDescription, locale: 'en_US', images: [socialImage] },
  twitter: { card: 'summary_large_image', site: xHandle ? '@' + xHandle : undefined, title: siteTitle, description: siteDescription, images: [socialImage] },
};

export const homeMetadata: Metadata = { ...siteMetadata, alternates: { canonical: '/' }, openGraph: { ...siteMetadata.openGraph, url: '/' } };
