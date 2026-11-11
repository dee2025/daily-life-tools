import ImageConverterTool from "@/components/tools/ImageConverterTool";
import { createToolAppMetadata } from "@/lib/seo";

export const metadata = createToolAppMetadata({ title: "Image Converter", description: "Convert and resize common image formats locally in your browser." });
export default function Page() { return <ImageConverterTool />; }
