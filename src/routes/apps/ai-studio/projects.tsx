import { createFileRoute } from "@tanstack/react-router";
import { ProjectsScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/projects")({
  head: ({ match }) => studioPageHead("projects", match.search.lang, "/apps/ai-studio/projects"),
  component: () => <ProjectsScreen />,
});
