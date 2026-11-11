import NotepadTool from "@/components/tools/NotepadTool";
import { createToolAppMetadata } from "@/lib/seo";

export const metadata = createToolAppMetadata({ title: "Online Notepad", description: "Use the private online notepad with tabs, rich text, image paste, and local saving." });
export default function Page() { return <NotepadTool />; }
