import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Understand how Daily Life Tools handles browser storage, uploaded files, analytics data, and third-party services.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main id="main-content" className="trust-page">
      <header className="trust-page__header"><Link href="/" className="brand"><span className="brand__mark" aria-hidden="true">D</span><span>Daily Life Tools</span></Link><Link href="/">Explore tools <span aria-hidden="true">→</span></Link></header>
      <article className="trust-page__article">
        <p className="section-label">Privacy policy</p>
        <h1>Clear information about what stays local and what is measured.</h1>
        <p className="trust-page__lead">Daily Life Tools is designed to minimize unnecessary data collection. This policy explains the current website behavior in plain language.</p>
        <p className="trust-page__updated">Last updated: 11 November 2026</p>

        <section><h2>Files and tool content</h2><p>Image conversion, QR-code generation, JSON processing, and similar supported operations are designed to run in your browser. Selected files and entered content are not intentionally uploaded to a Daily Life Tools server for processing.</p><p>You remain responsible for the information you enter or encode. Avoid placing passwords, API keys, confidential records, or other sensitive material into any online or browser-based tool unless you understand the risks.</p></section>

        <section><h2>Local browser storage</h2><p>The notepad, habit tracker, Pomodoro timer, and selected interface preferences use browser storage so information can remain available on the same browser. This data is not an online backup and does not automatically synchronize between devices.</p><p>Clearing site data, using private browsing, reinstalling a browser, or changing devices may remove or make locally stored information unavailable.</p></section>

        <section><h2>Analytics</h2><p>The website currently uses Google Analytics and Vercel Analytics to understand aggregate traffic and product usage, such as visited pages, approximate device information, referral source, and general interaction patterns. These services may process technical information including IP-derived location and browser or device identifiers according to their own policies.</p><p>Analytics is used to identify broken pages, understand which tools are useful, and improve performance. Daily Life Tools does not sell personal information.</p></section>

        <section><h2>Cookies and similar technologies</h2><p>Analytics providers may use cookies or comparable technologies. Local-storage entries used by the tools are functional browser data rather than advertising profiles. You can restrict cookies or clear stored website data through your browser settings, although doing so may reset saved notes, habits, timers, and theme preferences.</p></section>

        <section><h2>External links and downloaded files</h2><p>Pages may link to external destinations. Their privacy and security practices are outside the control of Daily Life Tools. Review generated and converted files before sharing them, and verify a QR code destination before printing or distributing it.</p></section>

        <section><h2>Policy changes</h2><p>This page will be updated when the website’s data practices materially change. The revision date above indicates the latest published version.</p></section>
      </article>
    </main>
  );
}
