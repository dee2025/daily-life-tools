import { SITE_URL } from "@/lib/seo";

const routes = [
  "",
  "/notepad",
  "/pomodoro",
  "/json-converter",
  "/image-converter",
  "/habit-tracker",
  "/qr-code-generator",
  "/about",
  "/privacy",
];

export default function sitemap() {
  return routes.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: "2026-11-11",
  }));
}
