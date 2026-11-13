import { createFileRoute } from "@tanstack/react-router";
import { CapabilityScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/assistant")({
  head: ({ match }) => studioPageHead("assistant", match.search.lang, "/apps/ai-studio/assistant"),
  component: () => <CapabilityScreen kind="assistant" />,
});
