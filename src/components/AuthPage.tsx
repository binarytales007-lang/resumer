import { useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import authVisualImg from '../assets/auth-visual.jpg';

interface AuthPageProps {
  onSignIn: () => Promise<void>;
  onBack: () => void;
}

export function AuthPage({ onSignIn, onBack }: AuthPageProps) {
  const [isSigningIn, setIsSigningIn] = useState(false);

  async function handleSignInClick() {
    if (isSigningIn) return;
    setIsSigningIn(true);
    try {
      await onSignIn();
    } finally {
      setIsSigningIn(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-white text-zinc-950 lg:grid-cols-2">
      {/* Left Column: Logo & Google-Only Auth Form */}
      <div className="flex flex-col justify-between p-6 sm:p-10">
        <div className="flex items-center justify-start">
          <span className="inline-flex items-center rounded-full border border-zinc-200/80 bg-zinc-50 px-5 py-2 text-lg font-bold tracking-tight text-zinc-950">
            Resumer
          </span>
        </div>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Welcome back
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
            Sign in with your Google account to create, edit, and export your ATS-ready resumes.
          </p>

          <button
            type="button"
            onClick={handleSignInClick}
            disabled={isSigningIn}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border border-zinc-200 bg-zinc-950 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-zinc-950/10 transition hover:bg-zinc-800 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-75"
          >
            {isSigningIn ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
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
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onBack}
            className="mt-3.5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-sm font-medium text-zinc-700 shadow-sm transition hover:bg-zinc-50 hover:text-zinc-950"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to home</span>
          </button>
        </div>

        <p className="text-center text-xs text-zinc-400">
          Secured with Google OAuth &amp; private Firestore storage
        </p>
      </div>

      {/* Right Column: Resume Builder Image + Overlay Text */}
      <div className="relative hidden overflow-hidden lg:m-4 lg:block lg:rounded-3xl">
        <img
          src={authVisualImg}
          alt="Minimalist resume builder workspace"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/35 to-zinc-950/10" />
        <div className="absolute inset-x-0 bottom-0 p-10 text-white">
          <h2 className="text-3xl font-bold leading-tight tracking-tight">
            Build a Clean Resume
            <br />
            That Gets You Hired.
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-200">
            Write in a focused split-screen workspace, enhance bullet points with one-click AI,
            and export crisp, selectable A4 PDFs.
          </p>
        </div>
      </div>
    </div>
  );
}
