import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteMetadata } from "@/lib/seo";
import { Weaving } from "./weaving";
import "./building.css";

const title = "Building";
const description = "This page is still taking shape.";

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false, follow: true },
  alternates: null,
  openGraph: { ...siteMetadata.openGraph, title, description, url: "/building" },
  twitter: { ...siteMetadata.twitter, title, description },
};

export default function Building() {
  return (
    <div id="top">
      <a className="skip-links" href="#links">Skip to site links</a>
      <Header home="/" />
      <main className="building">
        <Weaving />
        <h1>Building<span aria-hidden="true">.</span></h1>
        <a href="/">
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M16 9H2m6-6L2 9l6 6" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          Back home
        </a>
      </main>
      <Footer home="/" />
    </div>
  );
}
