import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const presentation = {
  notepad: { icon: "✎", label: "Writing tool", accent: "emerald" },
  pomodoro: { icon: "◷", label: "Focus tool", accent: "violet" },
  "json-converter": { icon: "{ }", label: "Developer tool", accent: "blue" },
  "image-converter": { icon: "◇", label: "Image tool", accent: "amber" },
  "habit-tracker": { icon: "✓", label: "Routine tool", accent: "emerald" },
  "qr-code-generator": { icon: "▦", label: "Sharing tool", accent: "cyan" },
};

export default function ToolLandingPage({ tool }) {
  const style = presentation[tool.slug];
  const appPath = `/tools${tool.path}`;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: tool.name, item: `${SITE_URL}${tool.path}` },
    ],
  };

  return (
    <main id="main-content" className={`landing-page landing-page--${style.accent}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c") }} />
      <header className="landing-header">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}><span className="brand__mark" aria-hidden="true">D</span><span>{SITE_NAME}</span></Link>
        <nav className="landing-nav" aria-label="Landing page navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#faq">FAQ</a>
          <Link href={appPath}>Open tool <span aria-hidden="true">↗</span></Link>
        </nav>
      </header>

      <section className="landing-hero">
        <div className="landing-hero__content">
          <p className="landing-kicker"><span className="landing-icon" aria-hidden="true">{style.icon}</span>{style.label}<b>Free</b></p>
          <h1>{tool.heading}</h1>
          <p className="landing-intro">{tool.intro}</p>
          <div className="landing-actions">
            <Link href={appPath} className="button button--primary">Open {tool.shortName} <span aria-hidden="true">→</span></Link>
            <a href="#how-it-works" className="button button--secondary">See how it works</a>
          </div>
          <div className="landing-trust">
            <span><b aria-hidden="true">✓</b> Free forever</span>
            <span><b aria-hidden="true">✓</b> No account</span>
            <span><b aria-hidden="true">✓</b> Browser-based</span>
          </div>
        </div>

        <aside className="landing-demo" aria-label={`${tool.shortName} highlights`}>
          <div className="landing-demo__bar"><span /><span /><span /><b>{SITE_URL.replace("https://", "")}{appPath}</b></div>
          <div className="landing-demo__body">
            <span className="landing-demo__icon" aria-hidden="true">{style.icon}</span>
            <h2>{tool.shortName}</h2>
            <p>Fast, private, and ready in your browser</p>
            <ul>{tool.features.slice(0, 3).map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
            <Link href={appPath}>Launch tool <span aria-hidden="true">↗</span></Link>
          </div>
        </aside>
      </section>

      <section className="landing-proof" aria-label="Tool benefits">
        <div><strong>0</strong><span>accounts needed</span></div>
        <div><strong>100%</strong><span>free core features</span></div>
        <div><strong>Local</strong><span>browser processing</span></div>
        <div><strong>Instant</strong><span>access on any device</span></div>
      </section>

      <section id="how-it-works" className="landing-steps" aria-labelledby="steps-title">
        <div><p className="section-label">Simple by design</p><h2 id="steps-title">Get the result in three steps</h2></div>
        <ol>{tool.steps.map((step, index) => <li key={step}><span>0{index + 1}</span><p>{step}</p></li>)}</ol>
      </section>
    </main>
  );
}
