import { createPageMetadata } from "@/lib/seo";
import ToolSeoContent from "@/components/ToolSeoContent";
import { TOOL_CONTENT } from "@/lib/tool-content";

export const metadata = createPageMetadata({
  title: "Free Image Converter Online",
  description: "Convert PNG, JPG, WebP, and other image formats online in your browser. Adjust quality and dimensions while keeping your files private.",
  path: "/image-converter",
  keywords: ["image converter", "png to jpg", "jpg to webp", "convert image online"],
});

export default function ImageConverterLayout({ children }) {
  return <>{children}<ToolSeoContent tool={TOOL_CONTENT.image} /></>;
}
