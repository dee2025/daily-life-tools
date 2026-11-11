import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";

const toolLinks = [
  ["Online Notepad", "/notepad"],
  ["Pomodoro Timer", "/pomodoro"],
  ["Habit Tracker", "/habit-tracker"],
  ["JSON Formatter", "/json-converter"],
  ["Image Converter", "/image-converter"],
  ["QR Code Generator", "/qr-code-generator"],
];

export default function SiteFooter() {
  return (
    <footer className="professional-footer">
      <div className="professional-footer__top">
        <div className="professional-footer__brand">
          <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
            <span className="brand__mark" aria-hidden="true">D</span><span>{SITE_NAME}</span>
          </Link>
          <p>Fast, focused browser tools for everyday work—built to be useful without accounts, unnecessary uploads, or distracting interfaces.</p>
          <span className="footer-status"><i aria-hidden="true" /> All tools available</span>
        </div>

        <nav aria-label="Productivity tools">
          <h2>Productivity</h2>
          {toolLinks.slice(0, 3).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-label="Developer and utility tools">
          <h2>Developer & utility</h2>
          {toolLinks.slice(3).map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-label="Site information">
          <h2>Site information</h2>
          <Link href="/about">About the project</Link>
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/sitemap.xml">XML sitemap</Link>
        </nav>
      </div>

      <div className="professional-footer__bottom">
        <p>© {new Date().getFullYear()} {SITE_NAME}. Built by Deepak Singh.</p>
        <p>Files and text stay in your browser whenever the selected tool supports local processing.</p>
      </div>
    </footer>
  );
}
