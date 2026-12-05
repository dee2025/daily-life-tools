import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About Sub4Sub Plus Tools",
  description: "Learn why Sub4Sub Plus Tools was created, how its free browser-based tools work, and the principles used to build them.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main id="main-content" className="trust-page">
      <header className="trust-page__header"><Link href="/" className="brand"><span className="brand__mark" aria-hidden="true">S</span><span>Sub4Sub Plus Tools</span></Link><Link href="/">Explore tools <span aria-hidden="true">→</span></Link></header>
      <article className="trust-page__article">
        <p className="section-label">About the project</p>
        <h1>Small tools should be simple, fast, and trustworthy.</h1>
        <p className="trust-page__lead">Sub4Sub Plus Tools is an independent collection of browser-based productivity, developer, and utility tools created and maintained by Deepak Singh.</p>

        <section><h2>Why this website exists</h2><p>Many everyday tasks—formatting JSON, converting an image, writing a quick note, tracking a habit, or generating a QR code—should not require a subscription or a complicated account. This website brings those tasks into focused interfaces that can be opened and used immediately.</p><p>The aim is not to publish hundreds of thin tools. Each addition should solve a recognizable problem, work comfortably on mobile and desktop, and explain its capabilities and limitations clearly.</p></section>

        <section><h2>How the tools are designed</h2><div className="trust-values"><article><span>01</span><h3>Useful first</h3><p>The working tool is the main product. Supporting content exists to help people understand and use it successfully.</p></article><article><span>02</span><h3>Privacy-conscious</h3><p>Files and text are processed locally whenever browser technology makes that practical. Storage behavior is explained on each page.</p></article><article><span>03</span><h3>Low friction</h3><p>Core tools do not require registration, payment, installation, or a lengthy onboarding flow.</p></article><article><span>04</span><h3>Honest limitations</h3><p>Local browser storage is not a backup, formats depend on browser support, and security-sensitive data should always be handled carefully.</p></article></div></section>

        <section><h2>Who creates and reviews the website?</h2><p>Deepak Singh builds, maintains, and reviews the tools and their supporting content. Functionality is tested through production builds and route checks before deployment. The website does not claim professional medical, legal, financial, or security certification.</p></section>

        <aside className="trust-page__cta"><div><span>Start with a practical tool</span><h2>Choose what you need and begin.</h2></div><Link href="/">View all free tools <span aria-hidden="true">→</span></Link></aside>
      </article>
    </main>
  );
}
