export const SITE_URL = "https://www.sub4subplus.com";
export const SITE_NAME = "Sub4Sub Plus Tools";
export const DEFAULT_DESCRIPTION =
  "Free, privacy-first productivity and developer tools that run in your browser, including a notepad, Pomodoro timer, JSON formatter, image converter, and habit tracker.";

export function createPageMetadata({ title, description, path, keywords = [] }) {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_IN",
      images: [{
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — private productivity and developer tools`,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ["/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function createToolAppMetadata({ title, description }) {
  return {
    title: `${title} App`,
    description,
    alternates: { canonical: null },
    robots: {
      index: false,
      follow: true,
      googleBot: { index: false, follow: true },
    },
  };
}
