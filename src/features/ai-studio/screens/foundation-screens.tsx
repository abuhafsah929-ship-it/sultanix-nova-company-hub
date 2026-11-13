import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clapperboard,
  FileSearch,
  FileText,
  FolderOpen,
  Globe2,
  Image,
  Layers3,
  LayoutTemplate,
  LockKeyhole,
  MessageSquare,
  Palette,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  Sparkles,
  Unplug,
  UploadCloud,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { BrandEmblem } from "@/components/brand";
import { EmptyPanel, InlineArrow, ProjectCard, SectionHeading } from "../components/workspace-ui";
import {
  filterPreviewProjects,
  projectKindLabel,
  projectKinds,
  type ProjectKind,
  type StudioPath,
} from "../types";
import { useStudio } from "../workspace-context";
import type { StudioText } from "../i18n";

export function PreviewNotice() {
  const { text } = useStudio();
  return (
    <aside className="ais-preview-notice" aria-label={text.previewNotice}>
      <span className="ais-notice-icon">
        <ShieldCheck size={18} />
      </span>
      <p>
        <strong>{text.previewNotice}.</strong> {text.previewNoticeBody}
      </p>
    </aside>
  );
}

function NewProjectButton() {
  const { text, openEditor } = useStudio();
  return (
    <button
      type="button"
      className="ais-button ais-button-primary"
      onClick={() => openEditor({ mode: "create" })}
    >
      <Plus size={17} />
      {text.createProject}
    </button>
  );
}

function PageHeading({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="ais-page-heading">
      <div>
        <span className="ais-eyebrow">SULTANIX AI STUDIO</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

const workspaces: {
  title: keyof StudioText;
  description: keyof StudioText;
  icon: LucideIcon;
  to?: StudioPath;
  tone: string;
}[] = [
  {
    title: "assistant",
    description: "assistantDescription",
    icon: MessageSquare,
    to: "/apps/ai-studio/assistant",
    tone: "gold",
  },
  {
    title: "writing",
    description: "writingDescription",
    icon: FileText,
    to: "/apps/ai-studio/writing",
    tone: "blue",
  },
  { title: "design", description: "designDescription", icon: Palette, tone: "violet" },
  { title: "image", description: "imageDescription", icon: Image, tone: "rose" },
  { title: "video", description: "videoDescription", icon: Clapperboard, tone: "gold" },
  { title: "documents", description: "documentsDescription", icon: FileSearch, tone: "blue" },
  { title: "translation", description: "translationDescription", icon: Globe2, tone: "green" },
  { title: "research", description: "researchDescription", icon: BookOpen, tone: "violet" },
  { title: "business", description: "businessDescription", icon: LayoutTemplate, tone: "green" },
  { title: "agents", description: "agentsDescription", icon: Workflow, tone: "rose" },
];

export function DashboardScreen() {
  const { text, locale, projects } = useStudio();
  return (
    <div className="ais-dashboard">
      <section className="ais-hero" aria-labelledby="ais-dashboard-title">
        <div className="ais-hero-copy">
          <span className="ais-eyebrow">
            <span />
            {text.heroEyebrow}
          </span>
          <h1 id="ais-dashboard-title">
            {text.heroTitle}
            <br />
            <em>{text.heroAccent}</em>
          </h1>
          <p>{text.heroBody}</p>
          <div className="ais-hero-actions">
            <NewProjectButton />
            <a href="#ais-workspaces" className="ais-button ais-button-secondary">
              {text.explore}
              <ArrowDown size={16} />
            </a>
          </div>
        </div>
        <div className="ais-hero-art" aria-hidden="true">
          <span className="ais-orbit ais-orbit-one" />
          <span className="ais-orbit ais-orbit-two" />
          <span className="ais-orbit ais-orbit-three" />
          <span className="ais-orbit-node ais-orbit-node-one" />
          <span className="ais-orbit-node ais-orbit-node-two" />
          <span className="ais-orbit-node ais-orbit-node-three" />
          <div className="ais-orbit-centre">
            <BrandEmblem tone="dark" decorative />
          </div>
          <span className="ais-orbit-caption">{text.heroCaption}</span>
          <span className="ais-orbit-cross">+</span>
        </div>
      </section>
      <div className="ais-summary-grid">
        <div className="ais-summary">
          <span className="ais-summary-icon">
            <FolderOpen size={20} />
          </span>
          <div>
            <span>{text.demoProjects}</span>
            <strong>{new Intl.NumberFormat(locale).format(projects.length)}</strong>
            <small>{text.sessionOnly}</small>
          </div>
        </div>
        <div className="ais-summary">
          <span className="ais-summary-icon">
            <Sparkles size={20} />
          </span>
          <div>
            <span>{text.aiStatus}</span>
            <strong className="ais-summary-text">{text.disabled}</strong>
            <small>{text.noRequests}</small>
          </div>
          <span className="ais-unconnected-dot" aria-hidden="true" />
        </div>
        <div className="ais-summary">
          <span className="ais-summary-icon">
            <LockKeyhole size={20} />
          </span>
          <div>
            <span>{text.account}</span>
            <strong className="ais-summary-text">{text.notConnected}</strong>
            <small>{text.noCloud}</small>
          </div>
          <span className="ais-unconnected-dot" aria-hidden="true" />
        </div>
      </div>
      <section className="ais-recent">
        <SectionHeading
          title={text.recentProjects}
          description={text.recentDescription}
          action={
            <Link to="/apps/ai-studio/projects" search={{ lang: locale }} className="ais-text-link">
              {text.viewAll}
              <ArrowRight size={15} className="ais-directional-icon" />
            </Link>
          }
        />
        {projects.length ? (
          <div className="ais-project-grid">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <EmptyPanel icon={FolderOpen} title={text.noRecent} action={<NewProjectButton />}>
            <p>{text.noRecentBody}</p>
          </EmptyPanel>
        )}
      </section>
      <div className="ais-workspace-section" id="ais-workspaces">
        <section>
          <SectionHeading title={text.workspacesTitle} description={text.workspacesBody} />
          <div className="ais-workspace-grid">
            {workspaces.map(({ title, description, icon: Icon, to, tone }) => {
              const content = (
                <>
                  <span className={`ais-workspace-icon ais-tone-${tone}`}>
                    <Icon size={21} strokeWidth={1.6} />
                  </span>
                  <span className="ais-workspace-card-copy">
                    <strong>{text[title]}</strong>
                    <span>{text[description]}</span>
                  </span>
                  <span className="ais-workspace-card-bottom">
                    <span
                      className={to ? "ais-capability ais-capability-preview" : "ais-capability"}
                    >
                      {to ? text.workspacePreview : text.planned}
                    </span>
                    {to && <InlineArrow />}
                  </span>
                </>
              );
              return to ? (
                <Link className="ais-workspace-card" key={title} to={to} search={{ lang: locale }}>
                  {content}
                </Link>
              ) : (
                <article className="ais-workspace-card ais-workspace-planned" key={title}>
                  {content}
                </article>
              );
            })}
          </div>
        </section>
        <aside className="ais-dashboard-aside" aria-label={text.availableTitle}>
          <div className="ais-available-card">
            <span className="ais-aside-icon">
              <Layers3 size={22} />
            </span>
            <h2>{text.availableTitle}</h2>
            <p>{text.availableBody}</p>
            <ul>
              {[text.availableOne, text.availableTwo, text.availableThree, text.availableFour].map(
                (item) => (
                  <li key={item}>
                    <Check size={15} />
                    <span>{item}</span>
                  </li>
                ),
              )}
            </ul>
            <Link to="/apps/ai-studio/projects" search={{ lang: locale }} className="ais-text-link">
              {text.viewAll}
              <ArrowUpRight size={15} className="ais-directional-icon" />
            </Link>
          </div>
          <div className="ais-roadmap-card">
            <span className="ais-eyebrow">{text.phaseOne}</span>
            <h2>{text.roadmap}</h2>
            <p>{text.roadmapBody}</p>
            <div className="ais-step-markers" aria-hidden="true">
              <span className="ais-step-current" />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </aside>
      </div>
      <PreviewNotice />
    </div>
  );
}

export function ProjectsScreen() {
  const { text, locale, projects } = useStudio();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<ProjectKind | "all">("all");
  const visible = filterPreviewProjects(projects, query, kind, locale);
  return (
    <div className="ais-page">
      <PageHeading
        title={text.projects}
        description={text.projectDescription}
        action={<NewProjectButton />}
      />
      <div className="ais-project-controls">
        <label className="ais-project-query">
          <span className="ais-sr-only">{text.searchProjects}</span>
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.searchPlaceholder}
            type="search"
            maxLength={80}
          />
        </label>
        <label className="ais-project-filter">
          <span className="ais-sr-only">{text.filterLabel}</span>
          <select
            value={kind}
            onChange={(event) => setKind(event.target.value as ProjectKind | "all")}
          >
            <option value="all">{text.allTypes}</option>
            {projectKinds.map((value) => (
              <option key={value} value={value}>
                {projectKindLabel(value, text)}
              </option>
            ))}
          </select>
        </label>
        <span className="ais-result-count" role="status">
          {new Intl.NumberFormat(locale).format(visible.length)} {text.projectCount}
        </span>
      </div>
      {!projects.length ? (
        <EmptyPanel icon={FolderOpen} title={text.noRecent} action={<NewProjectButton />}>
          <p>{text.noRecentBody}</p>
        </EmptyPanel>
      ) : visible.length ? (
        <div className="ais-project-grid">
          {visible.map((project) => (
            <ProjectCard project={project} key={project.id} headingLevel={2} />
          ))}
        </div>
      ) : (
        <EmptyPanel
          icon={Search}
          title={text.noResults}
          action={
            <button
              type="button"
              className="ais-button ais-button-secondary"
              onClick={() => {
                setQuery("");
                setKind("all");
              }}
            >
              {text.clearFilters}
            </button>
          }
        >
          <p>{text.noResultsBody}</p>
        </EmptyPanel>
      )}
      <PreviewNotice />
    </div>
  );
}

export function CapabilityScreen({ kind }: { kind: "assistant" | "writing" }) {
  const { text, locale } = useStudio();
  const isWriting = kind === "writing";
  const Icon = isWriting ? FileText : MessageSquare;
  const planned = isWriting
    ? [text.writingFutureOne, text.writingFutureTwo, text.writingFutureThree]
    : [text.assistantFutureOne, text.assistantFutureTwo, text.assistantFutureThree];
  return (
    <div className="ais-page">
      <PageHeading
        title={isWriting ? text.writing : text.assistant}
        description={isWriting ? text.writingIntro : text.assistantIntro}
      />
      <div className="ais-capability-hero">
        <span className="ais-large-icon">
          <Icon size={30} strokeWidth={1.4} />
        </span>
        <span className="ais-capability">{text.scopeLabel}</span>
        <h2>{isWriting ? text.writingTitle : text.assistantTitle}</h2>
        <p>{text.unavailableBody}</p>
        <div className="ais-planned-features">
          {planned.map((item) => (
            <span key={item}>
              <LockKeyhole size={14} />
              {item}
            </span>
          ))}
        </div>
        <div className="ais-offline-callout">
          <Unplug size={18} />
          <strong>{text.unavailable}</strong>
        </div>
        <Link to="/apps/ai-studio" search={{ lang: locale }} className="ais-text-link">
          {text.returnOverview}
          <ArrowRight size={15} className="ais-directional-icon" />
        </Link>
      </div>
      <PreviewNotice />
    </div>
  );
}

export function FilesScreen() {
  const { text } = useStudio();
  return (
    <div className="ais-page">
      <PageHeading title={text.files} description={text.filesIntro} />
      <EmptyPanel
        icon={UploadCloud}
        title={text.filesTitle}
        action={
          <button className="ais-button ais-button-secondary" type="button" disabled>
            <LockKeyhole size={16} />
            {text.uploadsDisabled}
          </button>
        }
      >
        <p>{text.filesBody}</p>
        <p className="ais-file-warning">{text.filesSafety}</p>
      </EmptyPanel>
      <PreviewNotice />
    </div>
  );
}

export function UsageScreen() {
  const { text } = useStudio();
  const services = [
    { title: text.providerStatus, body: text.providerOff, icon: Sparkles },
    { title: text.cloudStatus, body: text.cloudOff, icon: FolderOpen },
    { title: text.paymentStatus, body: text.paymentOff, icon: LockKeyhole },
  ];
  return (
    <div className="ais-page">
      <PageHeading title={text.usage} description={text.usageIntro} />
      <section className="ais-budget-card">
        <div>
          <span className="ais-eyebrow">{text.budget}</span>
          <strong dir="ltr">{text.zeroBudget}</strong>
          <p>{text.budgetBody}</p>
        </div>
        <span className="ais-budget-icon" aria-hidden="true">
          <ShieldCheck size={50} strokeWidth={1.1} />
        </span>
      </section>
      <div className="ais-service-list">
        {services.map(({ title, body, icon: Icon }) => (
          <div className="ais-service-row" key={title}>
            <span className="ais-summary-icon">
              <Icon size={20} />
            </span>
            <div>
              <h2>{title}</h2>
              <p>{body}</p>
            </div>
            <span className="ais-capability">{text.notConnected}</span>
          </div>
        ))}
      </div>
      <p className="ais-usage-disclaimer">{text.usageSafety}</p>
      <div className="ais-info-panel">
        <ShieldCheck size={22} />
        <div>
          <h2>{text.controlsTitle}</h2>
          <p>{text.controlsBody}</p>
        </div>
      </div>
    </div>
  );
}

export function SettingsScreen() {
  const { text, locale } = useStudio();
  return (
    <div className="ais-page">
      <PageHeading title={text.settings} description={text.settingsIntro} />
      <section className="ais-settings-card">
        <span className="ais-settings-icon">
          <Globe2 size={23} />
        </span>
        <div>
          <h2>{text.interfaceLanguage}</h2>
          <p>{text.languageDescription}</p>
          <div className="ais-language-options">
            {(["en", "ar"] as const).map((language) => (
              <Link
                key={language}
                to="/apps/ai-studio/settings"
                search={{ lang: language }}
                replace
                resetScroll={false}
                aria-current={locale === language ? "true" : undefined}
                className={
                  locale === language
                    ? "ais-language-option ais-language-selected"
                    : "ais-language-option"
                }
                lang={language}
                dir={language === "ar" ? "rtl" : "ltr"}
              >
                <span>{language === "en" ? text.english : text.arabic}</span>
                {locale === language && <Check size={17} />}
              </Link>
            ))}
          </div>
        </div>
      </section>
      {[
        { title: text.privacyTitle, body: text.privacyBody, icon: ShieldCheck },
        { title: text.accountTitle, body: text.accountBody, icon: LockKeyhole },
        { title: text.securityTitle, body: text.securityBody, icon: Settings2 },
      ].map(({ title, body, icon: Icon }) => (
        <section className="ais-settings-card" key={title}>
          <span className="ais-settings-icon">
            <Icon size={23} />
          </span>
          <div>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
        </section>
      ))}
    </div>
  );
}

export function StudioNotFoundScreen() {
  const { text, locale } = useStudio();
  return (
    <EmptyPanel
      icon={Search}
      title={text.notFoundTitle}
      headingLevel={1}
      action={
        <Link
          to="/apps/ai-studio"
          search={{ lang: locale }}
          className="ais-button ais-button-primary"
        >
          {text.returnOverview}
        </Link>
      }
    >
      <p>{text.notFoundBody}</p>
    </EmptyPanel>
  );
}
