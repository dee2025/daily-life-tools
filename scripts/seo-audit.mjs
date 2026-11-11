const baseUrl = process.argv[2] || "http://localhost:3000";
const indexableRoutes = [
  "/", "/notepad", "/pomodoro", "/json-converter", "/image-converter",
  "/habit-tracker", "/qr-code-generator", "/about", "/privacy",
];
const appRoutes = [
  "/tools/notepad", "/tools/pomodoro", "/tools/json-converter",
  "/tools/image-converter", "/tools/habit-tracker", "/tools/qr-code-generator",
];
const faqRoutes = new Set([
  "/notepad", "/pomodoro", "/json-converter", "/image-converter",
  "/habit-tracker", "/qr-code-generator",
]);

const extract = (html, pattern) => html.match(pattern)?.[1] || "";
const results = [];

for (const path of [...indexableRoutes, ...appRoutes]) {
  const response = await fetch(`${baseUrl}${path}`);
  const html = await response.text();
  const title = extract(html, /<title>(.*?)<\/title>/i);
  const description = extract(html, /<meta name="description" content="(.*?)"/i);
  const canonical = extract(html, /<link rel="canonical" href="(.*?)"/i);
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(html);
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
  const expectedIndexable = indexableRoutes.includes(path);
  const faqRequired = faqRoutes.has(path);
  const faqSchema = html.includes('"@type":"FAQPage"');
  const visibleFaqs = (html.match(/<details/gi) || []).length;

  results.push({
    path,
    status: response.status,
    title: title.length,
    description: description.length,
    canonical: canonical ? "yes" : "no",
    robots: noindex ? "noindex" : "index",
    h1: h1Count,
    faqs: faqRequired ? `${visibleFaqs}/${faqSchema ? "schema" : "missing"}` : "-",
    pass: response.status === 200 && Boolean(title) && Boolean(description)
      && h1Count === 1 && (expectedIndexable ? Boolean(canonical) && !noindex : noindex && !canonical)
      && (!faqRequired || (visibleFaqs >= 4 && faqSchema)),
  });
}

console.table(results);
if (results.some((result) => !result.pass)) process.exitCode = 1;
