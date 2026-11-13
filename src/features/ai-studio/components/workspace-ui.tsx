import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  Clapperboard,
  FileText,
  Folder,
  Palette,
  Pencil,
  Trash2,
  X,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { projectKindLabel, projectKinds, type PreviewProject, type ProjectKind } from "../types";
import { useStudio } from "../workspace-context";
import type { StudioText } from "../i18n";

export function ProjectIcon({
  kind,
  ...props
}: {
  kind: ProjectKind;
  size?: number;
  "aria-hidden"?: boolean;
}) {
  const Icon: LucideIcon = {
    general: Folder,
    writing: FileText,
    design: Palette,
    video: Clapperboard,
  }[kind];
  return <Icon {...props} />;
}

export function ProjectCard({
  project,
  headingLevel = 3,
}: {
  project: PreviewProject;
  headingLevel?: 2 | 3;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const { locale, text, openEditor } = useStudio();
  return (
    <article className={`ais-project ais-project-${project.kind}`}>
      <div className="ais-project-preview" aria-hidden="true">
        <span className="ais-project-art-line" />
        <span className="ais-project-art-line" />
        <span className="ais-project-art-line" />
        <span className="ais-project-art-icon">
          <ProjectIcon kind={project.kind} />
        </span>
        <span className="ais-project-type">{projectKindLabel(project.kind, text)}</span>
      </div>
      <div className="ais-project-content">
        <span className="ais-project-source">
          <span />
          {project.source === "sample" ? text.sample : text.yours}
        </span>
        <Heading className="ais-project-title" dir="auto">
          {project.title[locale]}
        </Heading>
        <div className="ais-project-bottom">
          <span>{projectKindLabel(project.kind, text)}</span>
          <div className="ais-project-actions">
            <button
              type="button"
              className="ais-icon-button"
              aria-label={`${text.editProject}: ${project.title[locale]}`}
              onClick={() => openEditor({ mode: "edit", project })}
            >
              <Pencil size={15} />
            </button>
            <button
              type="button"
              className="ais-icon-button"
              aria-label={`${text.deleteProject}: ${project.title[locale]}`}
              onClick={() => openEditor({ mode: "delete", project })}
            >
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="ais-section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyPanel({
  icon: Icon,
  title,
  children,
  action,
  headingLevel = 2,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  action?: ReactNode;
  headingLevel?: 1 | 2;
}) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  return (
    <div className="ais-empty">
      <span className="ais-empty-icon">
        <Icon size={26} strokeWidth={1.5} />
      </span>
      <Heading>{title}</Heading>
      <div className="ais-empty-copy">{children}</div>
      {action}
    </div>
  );
}

export function InlineArrow() {
  return <ArrowUpRight size={15} className="ais-directional-icon" aria-hidden="true" />;
}

function ProjectEditorForm() {
  const { editor, locale, text, saveProject, closeEditor } = useStudio();
  const existing = editor && editor.mode !== "create" ? editor.project : null;
  const [name, setName] = useState(existing?.title[locale] ?? "");
  const [kind, setKind] = useState<ProjectKind>(existing?.kind ?? "general");
  const [notes, setNotes] = useState(existing?.notes[locale] ?? "");
  const [error, setError] = useState<keyof StudioText | null>(null);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const failure = saveProject(name, kind, notes);
        setError(failure);
        if (failure) document.getElementById("ais-project-name")?.focus();
      }}
    >
      <label className="ais-field" htmlFor="ais-project-name">
        <span>{text.projectName}</span>
        <input
          id="ais-project-name"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            setError(null);
          }}
          maxLength={80}
          placeholder={text.namePlaceholder}
          autoComplete="off"
          dir="auto"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "ais-project-error" : undefined}
        />
      </label>
      {error && (
        <p id="ais-project-error" className="ais-form-error" role="alert">
          {text[error]}
        </p>
      )}
      <label className="ais-field" htmlFor="ais-project-kind">
        <span>{text.projectType}</span>
        <select
          id="ais-project-kind"
          value={kind}
          onChange={(event) => setKind(event.target.value as ProjectKind)}
        >
          {projectKinds.map((value) => (
            <option key={value} value={value}>
              {projectKindLabel(value, text)}
            </option>
          ))}
        </select>
      </label>
      <label className="ais-field" htmlFor="ais-project-notes">
        <span>{text.projectNotes}</span>
        <textarea
          id="ais-project-notes"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          maxLength={240}
          placeholder={text.notesPlaceholder}
          rows={3}
          dir="auto"
        />
      </label>
      <p className="ais-form-hint">{text.sensitiveNotice}</p>
      <div className="ais-dialog-actions">
        <button type="button" className="ais-button ais-button-secondary" onClick={closeEditor}>
          {text.cancel}
        </button>
        <button type="submit" className="ais-button ais-button-primary">
          {editor?.mode === "edit" ? text.save : text.createProject}
        </button>
      </div>
    </form>
  );
}

export function ProjectEditor() {
  const { editor, locale, text, closeEditor, restoreFocus, deleteProject } = useStudio();
  const isDelete = editor?.mode === "delete";
  return (
    <Dialog.Root
      open={editor !== null}
      onOpenChange={(open) => {
        if (!open) closeEditor();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="ais-dialog-overlay" data-ai-studio="" />
        <Dialog.Content
          className="ais-dialog"
          data-ai-studio=""
          dir={locale === "ar" ? "rtl" : "ltr"}
          lang={locale}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById(isDelete ? "ais-delete-cancel" : "ais-project-name")?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
        >
          <Dialog.Title className="ais-dialog-title">
            {isDelete
              ? text.deleteTitle
              : editor?.mode === "edit"
                ? text.editProject
                : text.createProject}
          </Dialog.Title>
          <Dialog.Description className="ais-dialog-description">
            {isDelete ? text.deleteDescription : text.editorDescription}
          </Dialog.Description>
          <Dialog.Close className="ais-dialog-close ais-icon-button" aria-label={text.close}>
            <X size={19} />
          </Dialog.Close>
          {isDelete && editor?.mode === "delete" ? (
            <>
              <p className="ais-delete-name" dir="auto">
                {editor.project.title[locale]}
              </p>
              <div className="ais-dialog-actions">
                <button
                  type="button"
                  className="ais-button ais-button-secondary"
                  id="ais-delete-cancel"
                  onClick={closeEditor}
                >
                  {text.cancel}
                </button>
                <button
                  type="button"
                  className="ais-button ais-button-danger"
                  onClick={() => deleteProject(editor.project.id)}
                >
                  {text.deleteConfirm}
                </button>
              </div>
            </>
          ) : editor ? (
            <ProjectEditorForm key={editor.mode === "edit" ? editor.project.id : "new"} />
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
