import { createFileRoute } from "@tanstack/react-router";
import { CapabilityScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/writing")({
  head: ({ match }) => studioPageHead("writing", match.search.lang, "/apps/ai-studio/writing"),
  component: () => <CapabilityScreen kind="writing" />,
});
