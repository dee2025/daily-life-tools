import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

const relatedTools = {
  "/notepad": [
    ["Pomodoro Timer", "/pomodoro"],
    ["Habit Tracker", "/habit-tracker"],
  ],
  "/pomodoro": [
    ["Online Notepad", "/notepad"],
    ["Habit Tracker", "/habit-tracker"],
  ],
  "/json-converter": [
    ["Image Converter", "/image-converter"],
    ["Online Notepad", "/notepad"],
  ],
  "/image-converter": [
    ["QR Code Generator", "/qr-code-generator"],
    ["JSON Formatter", "/json-converter"],
  ],
  "/habit-tracker": [
    ["Pomodoro Timer", "/pomodoro"],
    ["Online Notepad", "/notepad"],
  ],
  "/qr-code-generator": [
    ["Image Converter", "/image-converter"],
    ["JSON Formatter", "/json-converter"],
  ],
};

export default function ToolSeoContent({ tool }) {
  const appPath = `/tools${tool.path}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.name,
    url: `${SITE_URL}${tool.path}`,
    description: tool.description,
    applicationCategory: tool.category,
    operatingSystem: "Any modern web browser",
    browserRequirements: "Requires JavaScript",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: tool.features,
    isAccessibleForFree: true,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tool.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section id="features" className="tool-guide" aria-labelledby={`${tool.slug}-guide-title`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />

      <div className="tool-guide__inner">
        <div className="tool-guide__heading">
          <div>
            <p className="tool-guide__eyebrow">Built for real everyday work</p>
            <h2 id={`${tool.slug}-guide-title`}>{tool.guideTitle}</h2>
          </div>
          <p className="tool-guide__intro">{tool.overview[0]}</p>
        </div>

        <div className="tool-feature-grid">
          {tool.featureDetails.map(({ title, description }, index) => (
            <article key={title}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <div className="tool-value-section">
          <div className="tool-value-section__copy">
            <p className="tool-guide__eyebrow">When it helps</p>
            <h2>Made for the tasks you actually need to finish</h2>
            <p>{tool.overview[1]}</p>
            <div className="tool-privacy-note"><span aria-hidden="true">◉</span><div><strong>Privacy note</strong><p>{tool.privacy}</p></div></div>
          </div>
          <div className="tool-use-cases">
            {tool.useCases.map(({ title, description }) => (
              <article key={title}><span aria-hidden="true">✓</span><div><h3>{title}</h3><p>{description}</p></div></article>
            ))}
          </div>
        </div>

        <div className="tool-tips">
          <div><p className="tool-guide__eyebrow">Better results</p><h2>Practical tips</h2></div>
          <ul>{tool.tips.map((tip) => <li key={tip}><span aria-hidden="true">→</span><p>{tip}</p></li>)}</ul>
        </div>

        <div id="faq" className="tool-guide__faq">
          <p className="tool-guide__eyebrow">Clear answers</p>
          <h3>Frequently asked questions</h3>
          {tool.faqs.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>

        <div className="tool-final-cta">
          <div><span>Ready when you are</span><h2>Use {tool.shortName} now</h2><p>No installation, registration, or payment required.</p></div>
          <Link href={appPath}>Open free tool <span aria-hidden="true">→</span></Link>
        </div>

        <nav className="tool-guide__related" aria-label="Related free tools">
          <span>Continue with:</span>
          {relatedTools[tool.path].map(([label, href]) => (
            <Link key={href} href={href}>{label} <span aria-hidden="true">→</span></Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
