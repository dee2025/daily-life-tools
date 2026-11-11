import PomodoroTool from "@/components/tools/PomodoroTool";
import { createToolAppMetadata } from "@/lib/seo";

export const metadata = createToolAppMetadata({ title: "Pomodoro Timer", description: "Use the free focus timer with work, short-break, and long-break modes." });
export default function Page() { return <PomodoroTool />; }
