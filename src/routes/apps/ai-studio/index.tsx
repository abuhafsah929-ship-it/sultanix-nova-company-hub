import { createFileRoute } from "@tanstack/react-router";
import { DashboardScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/")({
  head: ({ match }) => studioPageHead("overview", match.search.lang, "/apps/ai-studio"),
  component: () => <DashboardScreen />,
});
