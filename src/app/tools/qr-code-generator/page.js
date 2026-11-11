import QrCodeGeneratorTool from "@/components/tools/QrCodeGeneratorTool";
import { createToolAppMetadata } from "@/lib/seo";

export const metadata = createToolAppMetadata({ title: "QR Code Generator", description: "Create static QR codes for URLs, text, Wi-Fi, and contacts with PNG and SVG downloads." });
export default function Page() { return <QrCodeGeneratorTool />; }
