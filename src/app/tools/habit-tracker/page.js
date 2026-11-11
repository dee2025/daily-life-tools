import HabitTrackerTool from "@/components/tools/HabitTrackerTool";
import { createToolAppMetadata } from "@/lib/seo";

export const metadata = createToolAppMetadata({ title: "Habit Tracker", description: "Track daily habits and monthly progress privately in your browser." });
export default function Page() { return <HabitTrackerTool />; }
