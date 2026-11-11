import JsonConverterTool from "@/components/tools/JsonConverterTool";
import { createToolAppMetadata } from "@/lib/seo";

export const metadata = createToolAppMetadata({ title: "JSON Formatter", description: "Format, validate, compare, explore, and convert JSON in your browser." });
export default function Page() { return <JsonConverterTool />; }
