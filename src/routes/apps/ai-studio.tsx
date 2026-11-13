import { createFileRoute } from "@tanstack/react-router";
import { readStudioSearch } from "@/features/ai-studio/i18n";
import { StudioFoundation } from "@/features/ai-studio/layouts/studio-layout";
import { StudioNotFoundScreen } from "@/features/ai-studio/screens/foundation-screens";
import { StudioRouteError, StudioRoutePending } from "@/features/ai-studio/components/route-states";
import studioCss from "@/features/ai-studio/styles/ai-studio.css?url";

export const Route = createFileRoute("/apps/ai-studio")({
  validateSearch: readStudioSearch,
  head: () => ({
    meta: [
      { title: "SULTANIX AI Studio | Foundation preview" },
      { name: "robots", content: "noindex, nofollow" },
    ],
    links: [{ rel: "stylesheet", href: studioCss }],
  }),
  component: StudioRoute,
  pendingComponent: StudioRoutePending,
  errorComponent: StudioRouteError,
  notFoundComponent: StudioNotFoundScreen,
});

function StudioRoute() {
  const { lang } = Route.useSearch();
  return <StudioFoundation locale={lang} />;
}
