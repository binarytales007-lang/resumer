import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  ChevronDown,
  Cloud,
  Download,
  Home,
  LayoutTemplate,
  Loader2,
  LogOut,
  Menu,
  Plus,
  Printer,
  Share2,
  Trash2,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import type { ResumeDocument } from '../lib/schema';
import type { SaveStatus } from '../hooks/useResumes';

interface HeaderProps {
  user: User;
  resumes: ResumeDocument[];
  activeId: string | null;
  saveStatus: SaveStatus;
  onSelectResume: (id: string) => void;
  onCreateResume: () => void;
  onDeleteResume: (id: string) => void;
  onGoHome: () => void;
  onOpenTemplates: () => void;
  onShare: () => void;
  onExportPdf: () => void;
  onSignOut: () => void;
}

export function Header({
  user,
  resumes,
  activeId,
  saveStatus,
  onSelectResume,
  onCreateResume,
  onDeleteResume,
  onGoHome,
  onOpenTemplates,
  onShare,
  onExportPdf,
  onSignOut,
}: HeaderProps) {
  const [navOpen, setNavOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const resumeRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAvatarError(false);
  }, [user.photoURL]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setNavOpen(false);
      }
      if (resumeRef.current && !resumeRef.current.contains(e.target as Node)) {
        setResumeOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const activeResume = resumes.find((r) => r.id === activeId);

  const menuActions = [
    {
      label: 'Home',
      icon: Home,
      onClick: onGoHome,
    },
    {
      label: 'Create New',
      icon: Plus,
      onClick: onCreateResume,
    },
    {
      label: 'Templates',
      icon: LayoutTemplate,
      onClick: onOpenTemplates,
    },
    {
      label: 'Download as PDF',
      icon: Download,
      onClick: onExportPdf,
    },
    {
      label: 'Share',
      icon: Share2,
      onClick: onShare,
    },
  ];

  return (
    <header className="no-print relative z-30 flex h-16 shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-5 text-zinc-900">
      <div className="flex items-center gap-3">
        {/* Hamburger Menu on the left of Resumer */}
        <div className="relative" ref={navRef}>
          <button
            type="button"
            onClick={() => setNavOpen((o) => !o)}
            aria-label="Open menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-800 transition hover:bg-zinc-100"
          >
            <Menu className="h-5 w-5" />
          </button>

          {navOpen && (
            <div className="absolute left-0 mt-2 w-60 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl">
              <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                Menu
              </div>
              {menuActions.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      item.onClick();
                      setNavOpen(false);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <span className="text-xl font-bold tracking-tight text-zinc-950">Resumer</span>

        <div className="ml-1 flex items-center gap-2">
          <div className="relative" ref={resumeRef}>
            <button
              type="button"
              onClick={() => setResumeOpen((o) => !o)}
              aria-label="Select resume"
              className="inline-flex max-w-[230px] items-center gap-2.5 rounded-full border border-zinc-300 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 transition hover:bg-zinc-50"
            >
              <span className="truncate">{activeResume?.title || 'Untitled Resume'}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-zinc-600 transition-transform ${
                  resumeOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {resumeOpen && (
              <div className="absolute left-0 mt-2 w-64 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl">
                <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Your Resumes
                </div>
                <div className="max-h-60 space-y-0.5 overflow-y-auto">
                  {resumes.map((r) => {
                    const isSelected = r.id === activeId;
                    return (
                      <div
                        key={r.id}
                        className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-sm transition ${
                          isSelected
                            ? 'bg-blue-50 text-blue-700'
                            : 'text-zinc-800 hover:bg-zinc-50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            onSelectResume(r.id);
                            setResumeOpen(false);
                          }}
                          className="flex flex-1 items-center gap-2 truncate text-left font-semibold"
                        >
                          {isSelected && <Check className="h-3.5 w-3.5 shrink-0 text-blue-600" />}
                          <span className="truncate">{r.title || 'Untitled Resume'}</span>
                        </button>
                        {resumes.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onDeleteResume(r.id);
                            }}
                            title="Delete resume"
                            className="ml-2 rounded-full p-1 text-zinc-400 transition hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hidden items-center gap-1.5 text-sm font-medium text-zinc-600 md:flex">
          {saveStatus === 'saving' && (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
              <span>Saving...</span>
            </>
          )}
          {saveStatus === 'saved' && (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              <span>Saved</span>
            </>
          )}
          {saveStatus === 'error' && (
            <>
              <AlertCircle className="h-4 w-4 text-rose-600" />
              <span className="text-rose-600">Save failed</span>
            </>
          )}
          {saveStatus === 'idle' && (
            <>
              <Cloud className="h-4 w-4 text-zinc-500" />
              <span>Synced</span>
            </>
          )}
        </div>
      </div>

      {/* Top Right: Only Export PDF + Google Profile Icon */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onExportPdf}
          className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 active:scale-[0.98]"
        >
          <Printer className="h-4 w-4" />
          <span>Export PDF</span>
        </button>

        <div className="relative" ref={profileRef}>
          <button
            type="button"
            onClick={() => setProfileOpen((o) => !o)}
            title={user.displayName ?? user.email ?? 'Account'}
            className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-zinc-300 bg-zinc-100 transition hover:ring-2 hover:ring-blue-500/30"
          >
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
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-zinc-200 bg-white p-2 shadow-xl">
              <div className="border-b border-zinc-100 px-3 py-2">
                <div className="truncate text-sm font-bold text-zinc-950">
                  {user.displayName || 'Account'}
                </div>
                {user.email && (
                  <div className="truncate text-xs text-zinc-500">{user.email}</div>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setProfileOpen(false);
                  onSignOut();
                }}
                className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
