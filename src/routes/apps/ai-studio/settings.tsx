import { createFileRoute } from "@tanstack/react-router";
import { SettingsScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/settings")({
  head: ({ match }) => studioPageHead("settings", match.search.lang, "/apps/ai-studio/settings"),
  component: () => <SettingsScreen />,
});
