import { Link, useLocation, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { LoaderCircle, TriangleAlert } from "lucide-react";
import { BrandEmblem } from "@/components/brand";
import { readStudioSearch, studioMessages } from "../i18n";

function RouteState({ loading, onRetry }: { loading: boolean; onRetry?: () => void }) {
  // Works outside the workspace provider, including an error in the layout itself.
  const search = useLocation({ select: (location) => location.search });
  const { lang } = readStudioSearch(search);
  const text = studioMessages[lang];
  const Icon = loading ? LoaderCircle : TriangleAlert;
  return (
    <main
      className="ais-route-state"
      data-ai-studio=""
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      aria-busy={loading}
    >
      <div className="ais-route-state-card">
        <BrandEmblem tone="dark" decorative className="ais-state-brand" />
        <span className="ais-eyebrow">{text.preview}</span>
        <Icon size={30} aria-hidden="true" />
        <h1>{loading ? text.loadingTitle : text.errorTitle}</h1>
        <p role={loading ? "status" : "alert"}>{loading ? text.loadingBody : text.errorBody}</p>
        {!loading && (
          <div className="ais-route-state-actions">
            <button type="button" className="ais-button ais-button-primary" onClick={onRetry}>
              {text.retry}
            </button>
            <Link to="/" className="ais-button ais-button-secondary">
              {text.backWebsite}
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export function StudioRoutePending() {
  return <RouteState loading />;
}

export function StudioRouteError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <RouteState
      loading={false}
      onRetry={() => {
        void router.invalidate();
        reset();
      }}
    />
  );
}
