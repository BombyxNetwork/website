import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteMetadata } from "@/lib/seo";
import { newTab, sites } from "@/lib/sites";
import "./download.css";

const title = "Download Bombyx";
const description =
  "Download the official signed Bombyx Android APK or launch the zero-install Web Miner on iOS, Android, and desktop.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/download" },
  openGraph: { ...siteMetadata.openGraph, title, description, url: "/download" },
  twitter: { ...siteMetadata.twitter, title, description },
};

export default function DownloadPage() {
  const hasTestFlightUrl = sites.iosTestFlight.includes("testflight.apple.com");

  return (
    <div id="top">
      <a className="skip-links" href="#downloads">Skip to downloads</a>
      <Header home="/" />
      <main className="download" id="downloads">
        <p className="download-eyebrow">Mobile &amp; Browser Mining</p>
        <h1>Run Bombyx anywhere.</h1>
        <p className="download-lead">
          Mine Proof-of-Useful-Work shares and run offline Qwen3.5-0.8B int7 inference natively on your phone, or open the Web Miner instantly in any desktop or mobile browser.
        </p>

        <section className="download-grid" aria-label="Download options">
          <article className="dl-card dl-card-primary">
            <div className="dl-head">
              <h2>Android APK</h2>
              <span className="dl-badge dl-badge-ember">Direct Download</span>
            </div>
            <p>
              Official signed ARM64 release APK with native Rust PoUW mining, local Qwen3.5-0.8B int7 inference, gateway AI Provider mode, thermal &amp; charge guards, and signed OTA updates.
            </p>
            <ul className="dl-specs">
              <li>Android 8.0+ (API 26) · arm64-v8a · 16 KB aligned</li>
              <li>SHA-256 verified weights from Hugging Face</li>
              <li>ML-KEM-768 &amp; ML-DSA-65 post-quantum channel</li>
            </ul>
            <div className="dl-actions">
              <a className="dl-btn dl-btn-solid" href={sites.androidApk} {...newTab}>
                Download APK (v0.1.1) ↗
              </a>
              <a className="dl-btn" href={sites.androidRelease} {...newTab}>
                SHA-256 &amp; Release Notes
              </a>
            </div>
          </article>

          <article className="dl-card">
            <div className="dl-head">
              <h2>iOS</h2>
              <span className="dl-badge dl-badge-ok">
                {hasTestFlightUrl ? "TestFlight Beta" : "Web Miner Ready"}
              </span>
            </div>
            <p>
              {hasTestFlightUrl
                ? "Native Apple Silicon Metal PoUW engine and local Qwen3.5-0.8B int7 inference (~31 tok/s on A16+), distributed via Apple TestFlight with signed idle OTA updates."
                : "Mine directly in iPhone Safari with zero installation—no TestFlight invite or App Store approval required. Native Apple Metal TestFlight is currently paused for internal evaluation."}
            </p>
            <ul className="dl-specs">
              <li>iPhone Safari · Instant Web Miner (WASM SIMD128)</li>
              <li>Custom dbx1… address · Private key never enters browser</li>
              <li>Native Apple Metal app (iOS 17+) held for internal builds</li>
            </ul>
            <div className="dl-actions">
              {hasTestFlightUrl ? (
                <>
                  <a className="dl-btn dl-btn-solid" href={sites.iosTestFlight} {...newTab}>
                    Join TestFlight ↗
                  </a>
                  <a className="dl-btn" href={sites.mine} {...newTab}>
                    Try Web Miner
                  </a>
                </>
              ) : (
                <a className="dl-btn dl-btn-solid" href={sites.mine} {...newTab}>
                  Open Web Miner on iOS ↗
                </a>
              )}
            </div>
          </article>

          <article className="dl-card">
            <div className="dl-head">
              <h2>Web Miner</h2>
              <span className="dl-badge">Zero Install</span>
            </div>
            <p>
              Open in Safari, Chrome, or Edge on phone or desktop. Uses WebGPU compute shaders where available and automatically falls back to multi-thread WASM SIMD128.
            </p>
            <ul className="dl-specs">
              <li>Works on iOS, Android, macOS, Windows &amp; Linux</li>
              <li>Paste any dbx1… address and tap Start</li>
              <li>No wallet private key ever enters the browser</li>
            </ul>
            <div className="dl-actions">
              <a className="dl-btn dl-btn-solid" href={sites.mine} {...newTab}>
                Launch Web Miner ↗
              </a>
              <a className="dl-btn" href={sites.wallet} {...newTab}>
                Get Wallet
              </a>
            </div>
          </article>
        </section>

        <section className="dl-desktop" aria-label="Desktop and GPU workers">
          <div>
            <h2>Desktop GPUs, Apple Silicon &amp; Linux Servers</h2>
            <p>
              For NVIDIA RTX (CUDA) rigs, Apple Silicon Macs, and multi-GPU servers, run the official CLI node and Docker CUDA worker for full-speed PoUW mining and AI service orders.
            </p>
          </div>
          <div className="dl-actions" style={{ marginTop: 0, paddingTop: 0 }}>
            <a className="dl-btn" href={`${sites.docs}/guides/ai-service-provider`} {...newTab}>
              GPU &amp; CLI Setup Guide ↗
            </a>
            <a className="dl-btn" href={sites.provider} {...newTab}>
              Provider Dashboard
            </a>
          </div>
        </section>

        <p className="dl-note">
          Always verify APK checksums against{" "}
          <a href={`${sites.github}/mining/releases`} {...newTab}>
            github.com/BombyxNetwork/mining/releases
          </a>
          . Mobile builds currently connect to Bombyx Devnet and include zero ads or third-party tracking—read our{" "}
          <a href="/privacy">Privacy Policy</a>.
        </p>
      </main>
      <Footer home="/" />
    </div>
  );
}
