import { SITE_NAME } from "@/lib/seo";

export default function manifest() {
  return {
    name: `${SITE_NAME} — Free Browser Tools`,
    short_name: SITE_NAME,
    description: "Free privacy-conscious productivity, developer, and utility tools that run in your browser.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1110",
    theme_color: "#10b981",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
