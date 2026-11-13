import { createFileRoute } from "@tanstack/react-router";
import { FilesScreen } from "@/features/ai-studio/screens/foundation-screens";
import { studioPageHead } from "@/features/ai-studio/route-meta";

export const Route = createFileRoute("/apps/ai-studio/files")({
  head: ({ match }) => studioPageHead("files", match.search.lang, "/apps/ai-studio/files"),
  component: () => <FilesScreen />,
});
