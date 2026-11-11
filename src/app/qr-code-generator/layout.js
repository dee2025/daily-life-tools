import ToolSeoContent from "@/components/ToolSeoContent";
import { createPageMetadata } from "@/lib/seo";
import { TOOL_CONTENT } from "@/lib/tool-content";

export const metadata = createPageMetadata({
  title: "Free QR Code Generator — No Signup or Expiration",
  description: "Create a free static QR code for a URL, text, Wi-Fi network, or contact. Customize colors and download PNG or SVG. No signup, tracking, or expiration.",
  path: "/qr-code-generator",
  keywords: [
    "free qr code generator",
    "qr code generator no signup",
    "qr code generator no expiration",
    "wifi qr code generator",
    "url qr code generator",
  ],
});

export default function QrCodeGeneratorLayout({ children }) {
  return <>{children}<ToolSeoContent tool={TOOL_CONTENT.qr} /></>;
}
