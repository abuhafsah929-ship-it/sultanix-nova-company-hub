import * as Dialog from "@radix-ui/react-dialog";
import { Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  ArrowLeft,
  ChevronRight,
  FileText,
  Files,
  FolderOpen,
  Globe2,
  LayoutDashboard,
  Menu,
  MessageSquare,
  Plus,
  Search,
  Settings2,
  Shield,
  Signal,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { BrandLockup } from "@/components/brand";
import type { StudioLocale } from "../i18n";
import type { StudioPath } from "../types";
import { useStudio } from "../workspace-context";
import { StudioProvider } from "../workspace-provider";
import { ProjectEditor } from "../components/workspace-ui";

const navigation = [
  {
    heading: "tools",
    items: [
      { key: "overview", to: "/apps/ai-studio", icon: LayoutDashboard },
      { key: "assistant", to: "/apps/ai-studio/assistant", icon: MessageSquare },
      { key: "writing", to: "/apps/ai-studio/writing", icon: FileText },
    ],
  },
  {
    heading: "personal",
    items: [
      { key: "projects", to: "/apps/ai-studio/projects", icon: FolderOpen },
      { key: "files", to: "/apps/ai-studio/files", icon: Files },
    ],
  },
  {
    heading: "preferences",
    items: [
      { key: "usage", to: "/apps/ai-studio/usage", icon: Signal },
      { key: "settings", to: "/apps/ai-studio/settings", icon: Settings2 },
    ],
  },
] as const;

type NavigationItem = (typeof navigation)[number]["items"][number];
const navigationItems = navigation.flatMap<NavigationItem>((group) => group.items);

function StudioNavigationLink({
  item: { key, to, icon: Icon },
  onNavigate,
  showCount = true,
}: {
  item: NavigationItem;
  onNavigate?: (() => void) | undefined;
  showCount?: boolean;
}) {
  const { locale, text, projects } = useStudio();
  return (
    <Link
      to={to}
      search={{ lang: locale }}
      activeOptions={{ exact: true }}
      className="ais-navigation-link"
      aria-label={text[key]}
      onClick={onNavigate}
      resetScroll
    >
      <Icon size={18} strokeWidth={1.7} aria-hidden="true" />
      <span>{text[key]}</span>
      {showCount && key === "projects" && (
        <span className="ais-navigation-count" aria-hidden="true">
          {new Intl.NumberFormat(locale).format(projects.length)}
        </span>
      )}
    </Link>
  );
}

function StudioSectionNavigation() {
  const { text } = useStudio();
  return (
    <nav className="ais-section-navigation" aria-labelledby="ais-sections-title">
      <div className="ais-section-navigation-heading">
        <strong id="ais-sections-title">{text.sections}</strong>
        <span className="ais-preview-revision">{text.navigationReview}</span>
      </div>
      <p>{text.sectionHint}</p>
      <div className="ais-section-navigation-links">
        {navigationItems.map((item) => (
          <StudioNavigationLink item={item} key={item.key} showCount={false} />
        ))}
      </div>
    </nav>
  );
}

function StudioNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const { text } = useStudio();
  return (
    <>
      <div className="ais-sidebar-brand">
        <Link to="/" aria-label={text.backWebsite} onClick={onNavigate}>
          <BrandLockup tone="dark" />
        </Link>
        <span className="ais-product-name">
          {text.product}
          <span className="ais-small-label">{text.previewShort}</span>
        </span>
      </div>
      <nav aria-label={text.navigation} className="ais-navigation">
        {navigation.map((group) => (
          <div className="ais-navigation-group" key={group.heading}>
            <p>{text[group.heading]}</p>
            {group.items.map((item) => (
              <StudioNavigationLink item={item} key={item.key} onNavigate={onNavigate} />
            ))}
          </div>
        ))}
      </nav>
      <div className="ais-sidebar-bottom">
        <div className="ais-sidebar-stage">
          <span>{text.phaseOne}</span>
          <strong>{text.phaseOneTitle}</strong>
          <p>{text.phaseOneBody}</p>
          <span className="ais-stage-line" aria-hidden="true">
            <span />
          </span>
        </div>
        <div className="ais-preview-identity">
          <span className="ais-identity-icon">
            <Shield size={18} />
          </span>
          <div>
            <strong>{text.localWorkspace}</strong>
            <span>{text.noAccount}</span>
          </div>
          <span className="ais-status-dot" aria-hidden="true" />
        </div>
        <Link className="ais-back-link" to="/" onClick={onNavigate}>
          <ArrowLeft size={14} className="ais-directional-icon" />
          {text.backWebsite}
        </Link>
      </div>
    </>
  );
}

function StudioLayout({ children }: { children?: ReactNode }) {
  const { locale, text, notice, openEditor } = useStudio();
  const pathname = useLocation({ select: (location) => location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const current = navigationItems.find((item) => item.to === pathname.replace(/\/$/, ""));
  const direction = locale === "ar" ? "rtl" : "ltr";
  return (
    <div
      className="ais-root"
      data-ai-studio=""
      data-preview-revision="foundation-nav-r2"
      lang={locale}
      dir={direction}
    >
      <a href="#ais-main" className="ais-skip-link">
        {text.skip}
      </a>
      <aside className="ais-sidebar" aria-label={text.navigation}>
        <StudioNavigation />
      </aside>
      <div className="ais-body">
        <header className="ais-topbar">
          <div className="ais-topbar-start">
            <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
              <Dialog.Trigger
                className="ais-icon-button ais-menu-trigger"
                aria-label={text.openMenu}
              >
                <Menu size={20} aria-hidden="true" />
                <span>{text.menu}</span>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="ais-menu-overlay" data-ai-studio="" />
                <Dialog.Content
                  className="ais-mobile-navigation"
                  data-ai-studio=""
                  lang={locale}
                  dir={direction}
                >
                  <Dialog.Title className="ais-sr-only">{text.navigation}</Dialog.Title>
                  <Dialog.Description className="ais-sr-only">{text.preview}</Dialog.Description>
                  <Dialog.Close
                    className="ais-menu-close ais-icon-button"
                    aria-label={text.closeMenu}
                  >
                    <X size={22} />
                  </Dialog.Close>
                  <StudioNavigation onNavigate={() => setMenuOpen(false)} />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
            <div className="ais-breadcrumb">
              <span>{text.workspace}</span>
              <ChevronRight size={13} className="ais-directional-icon" aria-hidden="true" />
              <strong>{current ? text[current.key] : text.product}</strong>
            </div>
          </div>
          <div className="ais-topbar-actions">
            <span className="ais-preview-badge">
              <span />
              {text.preview}
            </span>
            <Link
              className="ais-icon-button ais-project-search"
              to="/apps/ai-studio/projects"
              search={{ lang: locale }}
              aria-label={text.searchProjects}
            >
              <Search size={19} />
            </Link>
            <Link
              className="ais-language-switch"
              to={(current?.to ?? "/apps/ai-studio") as StudioPath}
              search={{ lang: locale === "en" ? "ar" : "en" }}
              replace
              resetScroll={false}
              aria-label={text.language}
            >
              <Globe2 size={16} />
              <span lang={locale === "en" ? "ar" : "en"}>
                {locale === "en" ? "العربية" : "English"}
              </span>
            </Link>
            <button
              type="button"
              className="ais-button ais-button-primary ais-topbar-create"
              aria-label={text.newProject}
              onClick={() => openEditor({ mode: "create" })}
            >
              <Plus size={16} />
              <span>{text.newProject}</span>
            </button>
          </div>
        </header>
        <StudioSectionNavigation />
        <main id="ais-main" className="ais-main" tabIndex={-1}>
          {children ?? <Outlet />}
        </main>
        <footer className="ais-footer">
          <span>{text.footer}</span>
          <span>{text.preview}</span>
        </footer>
      </div>
      <div className="ais-toast" role="status" aria-live="polite" aria-atomic="true">
        {notice ? text[notice] : ""}
      </div>
      <ProjectEditor />
    </div>
  );
}

export function StudioFoundation({
  locale,
  children,
}: {
  locale: StudioLocale;
  children?: ReactNode;
}) {
  return (
    <StudioProvider locale={locale}>
      <StudioLayout>{children}</StudioLayout>
    </StudioProvider>
  );
}
