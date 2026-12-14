import { siteLink } from "@/lib/sites";

export function SocialLinks() {
  return (
    <div className="social-links">
      <a {...siteLink("x")} aria-label="Bombyx on X" title="X">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
          <path d="M18.9 2H22l-7.1 8.12L23.25 22h-6.54l-5.13-7.32L5.17 22H2.04l8.08-9.23L2.1 2h6.71l4.64 6.26L18.9 2Zm-1.1 18.1h1.82L7.83 3.8H5.87L17.8 20.1Z" />
        </svg>
      </a>
      <a {...siteLink("github")} aria-label="Bombyx on GitHub" title="GitHub">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
          <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18a4.64 4.64 0 0 1 1.24 3.22c0 4.61-2.81 5.62-5.49 5.92.43.37.81 1.1.81 2.23v3.28c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
        </svg>
      </a>
    </div>
  );
}
