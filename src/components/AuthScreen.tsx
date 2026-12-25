import { FileText, Sparkles, Printer, ShieldCheck, AlertTriangle } from 'lucide-react';

interface AuthScreenProps {
  onSignIn: () => void;
  error: string | null;
  isConfigured: boolean;
}

export function AuthScreen({ onSignIn, error, isConfigured }: AuthScreenProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-950 px-6 py-12 text-zinc-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.12),_transparent_50%)]" />

      <div className="relative z-10 w-full max-w-md rounded-2xl border border-zinc-800/80 bg-zinc-900/70 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 ring-1 ring-indigo-500/30">
            <FileText className="h-5 w-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-white">Resumer</h1>
            <p className="text-xs text-zinc-400">Minimalist AI Resume Builder</p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Craft an ATS-ready resume in minutes.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Write with live A4 preview, enhance bullet points with AI, and export clean
          selectable-text PDFs.
        </p>

        <div className="mt-6 space-y-3 border-y border-zinc-800/80 py-5 text-xs text-zinc-300">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-indigo-400" />
            <span>One-click AI summary &amp; action-verb bullet rewriting</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Printer className="h-4 w-4 text-indigo-400" />
            <span>Print-safe Classic &amp; Modern A4 templates</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-4 w-4 text-indigo-400" />
            <span>Real-time cloud sync to your private Firestore</span>
          </div>
        </div>

        {!isConfigured && (
          <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Firebase keys are missing. Copy <code className="font-mono">.env.example</code> to{' '}
              <code className="font-mono">.env</code> and add your{' '}
              <code className="font-mono">VITE_FIREBASE_*</code> values.
            </span>
          </div>
        )}

        {error && (
          <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2.5 text-xs text-rose-200">
            {error}
          </div>
        )}

        <button
          type="button"
          onClick={onSignIn}
          className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-zinc-950 shadow-sm transition hover:bg-zinc-200 active:scale-[0.99]"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>
      </div>
    </div>
  );
}
