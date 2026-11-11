import ToolLandingPage from "@/components/ToolLandingPage";
import { TOOL_CONTENT } from "@/lib/tool-content";

export default function QrCodeGeneratorLandingPage() {
  return <ToolLandingPage tool={TOOL_CONTENT.qr} />;
}
