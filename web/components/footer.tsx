import { siteLink } from "@/lib/sites";
import { SocialLinks } from "./social-links";

const groups = [
  {
    title: "Network",
    links: [
      ["Block explorer", siteLink("explorer"), "Explorer"],
      ["Network status", siteLink("status"), "Status"],
      ["Faucet", siteLink("faucet")],
    ],
  },
  {
    title: "Apps",
    links: [
      ["Web Miner", siteLink("mine")],
      ["Mobile App", siteLink("download")],
      ["Wallet", siteLink("wallet")],
      ["Compute console", siteLink("console"), "Console"],
      ["Provider", siteLink("provider")],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Documentation", siteLink("docs"), "Docs"],
      ["Developers", siteLink("developers")],
      ["White Paper", siteLink("whitepaper")],
    ],
  },
] as const;

export function Footer({ home = "#top" }: { home?: string }) {
  return (
    <footer className="site-footer" id="links" tabIndex={-1}>
      <div className="footer-inner">
        <div className="footer-identity">
          <a className="footer-brand" href={home} aria-label="Bombyx home">
            <span className="brand-icon" />bombyx
          </a>
          <p>A post-quantum blockchain secured by useful AI work.</p>
          <SocialLinks />
        </div>
        <nav aria-label="Site directory">
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(([label, link, short]) => (
                  <li key={label}>
                    <a {...link}>
                      {short ? <><span className="footer-full">{label}</span><span className="footer-short">{short}</span></> : label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} Bombyx Labs</small>
        <a className="footer-privacy" {...siteLink("privacy")}>Privacy Policy</a>
        <a className="back-top" href="#top" aria-label="Back to top"><span>Back to top</span>
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M8 14V2M2.5 7.5 8 2l5.5 5.5" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
