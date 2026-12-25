import { useState } from 'react';
import {
  Clock,
  FileText,
  Home,
  LayoutTemplate,
  LogOut,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import classicResumeImg from '../../templates/classic-resume.jpg';
import executiveResumeImg from '../../templates/executive-resume.jpg';
import modernResumeImg from '../../templates/modern-resume.jpg';
import templateOneImg from '../../templates/template1.jpg';
import templateTwoImg from '../../templates/template2.jpg';
import {
  TEMPLATE_META,
  type ResumeDocument,
  type TemplateType,
} from '../lib/schema';

interface DashboardHomeProps {
  user: User;
  resumes: ResumeDocument[];
  activeId: string | null;
  onOpenResume: (id: string) => void;
  onCreateResume: (template?: TemplateType) => void;
  onUseTemplate: (template: TemplateType) => void;
  onDeleteResume: (id: string) => void;
  onOpenEditor: () => void;
  onSignOut: () => void;
}

const TEMPLATE_IMAGES: Record<TemplateType, string> = {
  classic: classicResumeImg,
  executive: executiveResumeImg,
  modern: modernResumeImg,
  creative: templateOneImg,
  amber: templateTwoImg,
};

export function DashboardHome({
  user,
  resumes,
  activeId,
  onOpenResume,
  onCreateResume,
  onUseTemplate,
  onDeleteResume,
  onOpenEditor,
  onSignOut,
}: DashboardHomeProps) {
  const [avatarError, setAvatarError] = useState(false);

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white text-zinc-900">
      {/* Dashboard Header: Resumer logo on left, Profile icon on right */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-6">
        <span className="text-xl font-bold tracking-tight text-zinc-950">Resumer</span>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <div className="text-sm font-semibold text-zinc-900">
              {user.displayName || 'User'}
            </div>
            {user.email && <div className="text-xs text-zinc-500">{user.email}</div>}
          </div>
          <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-zinc-300 bg-zinc-100">
            {user.photoURL && !avatarError ? (
              <img
                src={user.photoURL}
                alt={user.displayName ?? 'User avatar'}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-bold text-zinc-800">
                {(user.displayName || user.email || 'U')[0].toUpperCase()}
              </span>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar with essential options + bg-red-500 Logout button at very bottom */}
        <aside className="flex w-64 shrink-0 flex-col justify-between border-r border-zinc-200 bg-white p-4">
          <nav className="space-y-1.5" aria-label="Dashboard navigation">
            <button
              type="button"
              onClick={() => scrollTo('dashboard-recents')}
              className="flex w-full items-center gap-3 rounded-full bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => onCreateResume()}
              className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              <Plus className="h-4 w-4" />
              <span>New Resume</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('dashboard-recents')}
              className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              <Clock className="h-4 w-4" />
              <span>Recents</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('dashboard-templates')}
              className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              <LayoutTemplate className="h-4 w-4" />
              <span>Templates</span>
            </button>

            {activeId && (
              <button
                type="button"
                onClick={onOpenEditor}
                className="flex w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-950"
              >
                <Pencil className="h-4 w-4" />
                <span>Resume Editor</span>
              </button>
            )}
          </nav>

          <button
            type="button"
            onClick={onSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-red-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-red-600 active:scale-[0.98]"
          >
            <LogOut className="h-4 w-4" />
            <span>Log Out</span>
          </button>
        </aside>

        {/* Right Main Content: Recents + Templates */}
        <main className="flex-1 overflow-y-auto bg-slate-50/70 p-8">
          <div className="mx-auto max-w-6xl space-y-12">
            {/* Recents Section */}
            <section id="dashboard-recents">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-zinc-950">Recents</h1>
                  <p className="mt-0.5 text-sm text-zinc-600">
                    Pick up where you left off on your saved resumes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCreateResume()}
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500"
                >
                  <Plus className="h-4 w-4" />
                  <span>Create New</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {resumes.map((r) => {
                  const tplMeta =
                    TEMPLATE_META.find((t) => t.id === r.template) ?? TEMPLATE_META[0];
                  const updatedLabel = new Date(r.updatedAt).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  });

                  return (
                    <div
                      key={r.id}
                      className="group flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-5 shadow-xs transition hover:border-blue-300 hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className="flex h-9 w-9 items-center justify-center rounded-xl text-white"
                              style={{ backgroundColor: tplMeta.accent }}
                            >
                              <FileText className="h-4 w-4" />
                            </span>
                            <div>
                              <h2 className="line-clamp-1 text-base font-bold text-zinc-950">
                                {r.title || 'Untitled Resume'}
                              </h2>
                              <p className="text-xs font-medium text-zinc-500">
                                {tplMeta.name} · Updated {updatedLabel}
                              </p>
                            </div>
                          </div>

                          {resumes.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onDeleteResume(r.id)}
                              title="Delete resume"
                              className="rounded-full p-1.5 text-zinc-400 transition hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          )}
                        </div>

                        <p className="mt-3 line-clamp-2 text-xs text-zinc-600">
                          {r.personalInfo.fullName || 'No name added yet'}
                          {r.personalInfo.jobTitle ? ` — ${r.personalInfo.jobTitle}` : ''}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenResume(r.id)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-zinc-950 hover:text-white"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        <span>Open in Editor</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Templates Section */}
            <section id="dashboard-templates">
              <div className="mb-5">
                <h2 className="text-2xl font-bold tracking-tight text-zinc-950">Templates</h2>
                <p className="mt-0.5 text-sm text-zinc-600">
                  Start a new resume from any of our 5 print-safe designs.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {TEMPLATE_META.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs transition hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <div className="aspect-[210/297] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                      <img
                        src={TEMPLATE_IMAGES[tpl.id]}
                        alt={`${tpl.name} template`}
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3 space-y-2.5 px-1">
                      <div>
                        <div className="text-sm font-bold text-zinc-950">{tpl.name}</div>
                        <div className="text-[11px] font-medium text-zinc-500">
                          {tpl.subtitle}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onUseTemplate(tpl.id)}
                        className="w-full rounded-full bg-zinc-950 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-600"
                      >
                        Use Template
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
