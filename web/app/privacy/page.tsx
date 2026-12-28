import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { siteMetadata } from "@/lib/seo";
import "./privacy.css";

const title = "Privacy Policy";
const description = "How Bombyx Labs handles website visits, mobile apps, wallet connections, faucet requests and public blockchain data, and how to contact us about your privacy.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { ...siteMetadata.openGraph, title, description, url: "/privacy" },
  twitter: { ...siteMetadata.twitter, title, description },
};

const topics = [
  {
    id: "website",
    heading: "Website visits",
    content: <>
      <p>You can read our website, documentation and white paper without creating an account or connecting a wallet. Our servers receive your IP address, the page you request, the time of the request and browser headers. We use these details to deliver pages, diagnose errors and protect our services from abuse.</p>
      <p>The main website loads fonts locally and runs its animations in your browser. It does not set advertising cookies or load third-party analytics.</p>
    </>,
  },
  {
    id: "storage",
    heading: "Browser storage",
    content: <>
      <p>The documentation and block explorer can remember your theme. The documentation also remembers your preferred SDK. The explorer keeps recent searches in the current browser tab. You can clear them in the search menu.</p>
      <p>The provider dashboard can remember a public address. The compute console can save drafts, including their contents, on your device. These settings and drafts can stay there until you remove them or clear that site’s data. Export any drafts you want to keep first.</p>
    </>,
  },
  {
    id: "wallet",
    heading: "Wallet and public transactions",
    content: <>
      <p>The Bombyx Wallet extension stores your password-encrypted wallet, account names and addresses, network settings, connected sites and recent transaction references on your device. Your password and recovery words stay in the extension. While the wallet is unlocked, the browser keeps the decrypted seed in session memory and clears it when the wallet locks or you close the browser. The extension does not use analytics.</p>
      <p>When you approve a connection, the site receives only the public address of the one account you choose for it. Each signature, payment and contract call requires separate approval.</p>
      <p>To check balances and look up transactions, the extension sends public addresses and transaction IDs to the node and explorer you select. Their operators can see the requests and your IP address. When you send a payment or submit a contract call, the extension sends the signed transaction to the selected node.</p>
      <p>Confirmed transactions can reveal addresses, amounts and other transaction data. Anyone can copy these records and may be able to associate them with you. Bombyx Labs cannot erase records from independent copies of the blockchain. Removing a wallet or clearing browser data does not remove transaction history from the network.</p>
    </>,
  },
  {
    id: "faucet",
    heading: "Faucet claims",
    content: <>
      <p>When you connect Bombyx Wallet, the faucet receives the public address you approve. It does not ask for your email address or set a sign-in cookie. The page keeps your selected address in memory. You can change it by reconnecting your wallet.</p>
      <p>We use <a href="https://www.cloudflare.com/turnstile-privacy-policy/">Cloudflare Turnstile</a> to check each request for automated activity. Cloudflare processes browser and connection signals, including your IP address. We use the verification result, your IP information and receiving address to limit repeated claims.</p>
      <p>To confirm you control the receiving address, we ask you to sign a one-time message. The faucet checks your signature and public key against the address, site and network. The challenge expires after two minutes. This signature does not authorize spending and is not published on the blockchain.</p>
      <p>The faucet keeps a record of payout requests to track their status and avoid duplicate payments. A completed payout is a public transaction.</p>
    </>,
  },
  {
    id: "mobile",
    heading: "Bombyx Mobile app",
    content: <>
      <p>The Bombyx mobile app for iOS and Android does not require an account, does not collect personal profiles, does not display advertisements, and does not include third-party analytics or cross-app tracking SDKs.</p>
      <p>Local AI inference runs entirely on your device. When you choose to download the optional Qwen3.5-0.8B weight pack, the app fetches the model files directly from Hugging Face and verifies their SHA-256 checksum locally. Your prompts and generated responses stay on your device and are not sent to Bombyx Labs.</p>
      <p>Your preferences, worker label and optional receiving address are stored locally on your device. If you connect to a pool or use the optional ML-KEM device key mode, the device key seed stays in app-private storage and only your public receiving address, worker label and submitted PoUW shares are sent to the configured pool, which receives your IP address as part of standard network requests. Signed over-the-air update checks fetch a static update manifest without sending device identifiers.</p>
    </>,
  },
  {
    id: "compute",
    heading: "Compute and provider tools",
    content: <>
      <p>When you connect the compute console to a client, it keeps the API key in page memory and forwards it with requests to that client. Reloading or disconnecting clears the key from the page. Uploading a batch sends its contents to the connected client. Submitting work can make those inputs available to the compute provider processing the order.</p>
      <p>The provider dashboard sends the address you enter to the configured pool to retrieve worker statistics and payouts. Check who operates your client, provider or pool before sharing sensitive information.</p>
    </>,
  },
  {
    id: "sharing",
    heading: "Sharing and retention",
    content: <>
      <p>We use hosting, email and security providers to run these services. They may process information in countries other than yours. Sites you visit through our links, including GitHub and X, have their own privacy policies.</p>
      <p>We use operational records to investigate errors, prevent abuse and reconcile payouts. How long we need a record depends on whether a request, incident or payment is still open and whether a legal recordkeeping obligation applies.</p>
      <p>If you contact us, we use your email address and message to answer your question and handle any follow-up. Please leave out passwords, recovery words and private keys.</p>
    </>,
  },
  {
    id: "contact",
    heading: "Your choices and rights",
    content: <>
      <p>Email Bombyx Labs at <a href="mailto:dev@bombyx.network">dev@bombyx.network</a> to ask about your information. Tell us which service you used and what you would like us to do. We may need to verify your identity before responding.</p>
      <p>Depending on where you live, you may have the right to access, correct, delete or obtain a copy of your personal information, restrict its use or withdraw consent where we rely on it. You may also have the right to complain to your local data protection authority.</p>
      <p><strong>Right to object.</strong> You may be able to object to processing based on legitimate interests, including our interest in protecting the services against abuse. Contact us to explain your situation.</p>
      <p>We will post changes to this policy here and update the date above.</p>
    </>,
  },
];

export default function PrivacyPage() {
  return (
    <div id="top">
      <a className="skip-links" href="#policy">Skip to privacy policy</a>
      <Header home="/" />
      <main className="privacy" id="policy">
        <h1>Privacy Policy</h1>
        <p className="privacy-date">Last updated <time dateTime="2026-12-28">December 28, 2026</time></p>
        <div className="privacy-layout">
          <nav aria-label="Privacy policy contents">
            {topics.map(({ id, heading }) => <a key={id} href={`#${id}`}>{heading}</a>)}
          </nav>
          <article>
            <p>This policy describes how Bombyx Labs handles information when you use bombyx.network, the Bombyx mobile app, the tools we operate and the Bombyx Wallet extension. Independent node operators, pools and third-party apps decide how they handle information you send to them.</p>
            {topics.map(({ id, heading, content }) => (
              <div key={id}>
                <h2 id={id}>{heading}</h2>
                {content}
              </div>
            ))}
          </article>
        </div>
      </main>
      <Footer home="/" />
    </div>
  );
}
