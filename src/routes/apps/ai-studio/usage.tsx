import { createFileRoute } from "@tanstack/react-router";
import { UsageScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/usage")({
  head: ({ match }) => studioPageHead("usage", match.search.lang, "/apps/ai-studio/usage"),
  component: () => <UsageScreen />,
});
