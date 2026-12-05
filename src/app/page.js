import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const tools = [
  { icon: "✎", title: "Online Notepad", desc: "Capture ideas in rich-text tabs with image paste and automatic local saving.", href: "/notepad", tag: "Write" },
  { icon: "◷", title: "Pomodoro Timer", desc: "Stay focused with structured work sessions, short breaks, and long breaks.", href: "/pomodoro", tag: "Focus" },
  { icon: "{ }", title: "JSON Formatter", desc: "Format, validate, compare, explore, and convert JSON directly in your browser.", href: "/json-converter", tag: "Develop" },
  { icon: "◇", title: "Image Converter", desc: "Convert and resize common image formats without uploading your files.", href: "/image-converter", tag: "Convert" },
  { icon: "✓", title: "Habit Tracker", desc: "Build consistent routines with daily check-ins and monthly progress insights.", href: "/habit-tracker", tag: "Improve" },
  { icon: "▦", title: "QR Code Generator", desc: "Create static QR codes for links, Wi-Fi, text, or contacts with no expiration.", href: "/qr-code-generator", tag: "Share" },
];

const itemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free online tools from Sub4Sub Plus Tools",
  itemListElement: tools.map((tool, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: tool.title,
    url: `${SITE_URL}${tool.href}`,
  })),
};

export default function HomePage() {
  return (
    <main id="main-content" className="home-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema).replace(/</g, "\\u003c") }} />

      <header className="site-header">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} home`}>
          <span className="brand__mark" aria-hidden="true">D</span><span>{SITE_NAME}</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#tools">All tools</a><a href="#why-us">Why use us</a>
          <Link className="site-nav__cta" href="/notepad">Open notepad</Link>
        </nav>
      </header>

      <section className="hero" aria-labelledby="home-heading">
        <div className="hero__glow" aria-hidden="true" />
        <p className="hero__kicker"><span /> No signup. No uploads. Just useful tools.</p>
        <h1 id="home-heading">Everyday online tools,<br /><em>without the clutter.</em></h1>
        <p className="hero__copy">A focused collection of free productivity and developer tools that run in your browser. Start instantly and keep your work private.</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#tools">Explore all tools <span aria-hidden="true">↓</span></a>
          <Link className="button button--secondary" href="/pomodoro">Start a focus session <span aria-hidden="true">→</span></Link>
        </div>
        <div className="trust-row" aria-label="Service benefits">
          <span><b aria-hidden="true">✓</b> Free to use</span><span><b aria-hidden="true">✓</b> Browser-based</span><span><b aria-hidden="true">✓</b> Mobile friendly</span>
        </div>
      </section>

      <section id="tools" className="tools-section" aria-labelledby="tools-heading">
        <div className="section-heading">
          <div><p className="section-label">Ready when you are</p><h2 id="tools-heading">Choose a tool and get started</h2></div>
          <p>Simple tools for the small tasks that fill your day.</p>
        </div>
        <div className="tool-grid">
          {tools.map((tool, index) => (
            <Link key={tool.href} href={tool.href} className={`tool-card tool-card--${index + 1}`}>
              <div className="tool-card__top"><span className="tool-card__icon" aria-hidden="true">{tool.icon}</span><span className="tool-card__tag">{tool.tag}</span></div>
              <h3>{tool.title}</h3><p>{tool.desc}</p><span className="tool-card__link">Open tool <span aria-hidden="true">↗</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section id="why-us" className="why-section" aria-labelledby="why-heading">
        <div className="why-section__content"><p className="section-label">Designed around you</p><h2 id="why-heading">Useful by design.<br />Private by default.</h2><p>Sub4Sub Plus Tools removes the usual friction—accounts, installations, and complicated menus—so you can finish the task and move on.</p></div>
        <div className="benefit-grid">
          <article><span>01</span><h3>Start immediately</h3><p>No registration or onboarding between you and the tool you need.</p></article>
          <article><span>02</span><h3>Keep control</h3><p>Tools process and save data locally whenever the feature supports it.</p></article>
          <article><span>03</span><h3>Work anywhere</h3><p>Responsive interfaces work comfortably across desktop, tablet, and mobile.</p></article>
          <article><span>04</span><h3>Choose your view</h3><p>Switch between light and dark themes, with your choice remembered.</p></article>
        </div>
      </section>

    </main>
  );
}
