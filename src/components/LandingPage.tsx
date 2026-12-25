import { useState } from 'react';
import classicResumeImg from '../../templates/classic-resume.jpg';
import executiveResumeImg from '../../templates/executive-resume.jpg';
import templateTwoImg from '../../templates/template2.jpg';
import modernResumeImg from '../../templates/modern-resume.jpg';
import templateOneImg from '../../templates/template1.jpg';
import {
  ArrowRight,
  Cloud,
  FileText,
  LayoutTemplate,
  Printer,
  ShieldCheck,
  Sparkles,
  ChevronDown,
} from 'lucide-react';

import type { TemplateType } from '../lib/schema';

interface LandingPageProps {
  onOpenAuth: (template?: TemplateType) => void;
}

const COLLECTION_TEMPLATES: Array<{
  id: TemplateType;
  name: string;
  tag: string;
  image: string;
}> = [
  { id: 'classic', name: 'Classic Executive', tag: 'Traditional · Serif', image: classicResumeImg },
  { id: 'modern', name: 'Modern Minimal', tag: 'Clean · Tech', image: modernResumeImg },
  { id: 'executive', name: 'Executive Split', tag: 'Structured · Bold', image: executiveResumeImg },
  { id: 'creative', name: 'Studio Contrast', tag: 'Creative · Sidebar', image: templateOneImg },
  { id: 'amber', name: 'Amber Accent', tag: 'Modern · Editorial', image: templateTwoImg },
];

const FAQS = [
  {
    q: 'Is Resumer free to use?',
    a: 'Yes. Sign in with your Google account to create, edit, and export unlimited ATS-friendly resumes at no cost.',
  },
  {
    q: 'How does the AI writing assistant work?',
    a: 'Click "Generate Summary" or "Enhance Bullet Points" inside the editor. Your request is proxied securely through our serverless endpoint to OpenRouter to craft concise, action-verb-driven resume copy.',
  },
  {
    q: 'Will my exported PDF have selectable text for ATS?',
    a: 'Yes. Resumer uses native browser A4 print styling so every heading, bullet point, and keyword in your PDF is real selectable text—never a flattened image.',
  },
  {
    q: 'Where is my resume data stored?',
    a: 'Your resumes are saved automatically to your private Cloud Firestore path, protected by strict owner-only security rules.',
  },
];

export function LandingPage({ onOpenAuth }: LandingPageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div id="home" className="min-h-screen bg-white text-zinc-900">
      {/* Top Hero Gradient Backdrop */}
      <div className="relative flex min-h-screen flex-col overflow-hidden bg-gradient-to-b from-sky-100/80 via-indigo-50/50 to-white">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-200/35 blur-3xl" />

        {/* Left Edge Tilted Resume Templates (major part inside viewport, top pointing toward headline) */}
        <img
          src={classicResumeImg}
          alt="Classic resume template preview"
          className="pointer-events-none absolute -left-14 top-20 z-0 hidden w-[320px] rotate-[16deg] select-none rounded-2xl border border-zinc-200/90 bg-white shadow-2xl lg:block xl:-left-16 xl:w-[380px]"
        />
        <img
          src={templateTwoImg}
          alt="Yellow accent resume template preview"
          className="pointer-events-none absolute -left-14 -bottom-24 z-0 hidden w-[320px] rotate-[16deg] select-none rounded-2xl border border-zinc-200/90 bg-white shadow-2xl lg:block xl:-left-16 xl:w-[380px]"
        />

        {/* Right Edge Tilted Resume Templates (major part inside viewport, top pointing toward headline) */}
        <img
          src={modernResumeImg}
          alt="Modern resume template preview"
          className="pointer-events-none absolute -right-14 top-20 z-0 hidden w-[320px] -rotate-[16deg] select-none rounded-2xl border border-zinc-200/90 bg-white shadow-2xl lg:block xl:-right-16 xl:w-[380px]"
        />
        <img
          src={templateOneImg}
          alt="Minimal resume template preview"
          className="pointer-events-none absolute -right-14 -bottom-24 z-0 hidden w-[320px] -rotate-[16deg] select-none rounded-2xl border border-zinc-200/90 bg-white shadow-2xl lg:block xl:-right-16 xl:w-[380px]"
        />

        {/* Floating Pill Navbar */}
        <header className="relative z-20 flex w-full items-center justify-between px-8 py-5 md:px-14">
          <a
            href="#home"
            className="inline-flex items-center rounded-full border border-zinc-200/80 bg-white/85 px-5 py-2 text-xl font-bold tracking-tight text-zinc-950 shadow-sm backdrop-blur-md transition hover:bg-white"
          >
            Resumer
          </a>

          <nav className="hidden items-center gap-1 rounded-full border border-zinc-200/80 bg-white/85 p-1.5 text-[15px] font-medium text-zinc-600 shadow-sm backdrop-blur-md md:absolute md:left-1/2 md:flex md:-translate-x-1/2">
            <a
              href="#home"
              className="rounded-full bg-zinc-950 px-5 py-2 text-white transition"
            >
              Home
            </a>
            <a
              href="#features"
              className="rounded-full px-5 py-2 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              Features
            </a>
            <a
              href="#templates"
              className="rounded-full px-5 py-2 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              Templates
            </a>
            <a
              href="#how-it-works"
              className="rounded-full px-5 py-2 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="rounded-full px-5 py-2 transition hover:bg-zinc-100 hover:text-zinc-950"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenAuth()}
              className="hidden rounded-full border border-zinc-200 bg-white/90 px-6 py-2.5 text-[15px] font-medium text-zinc-800 shadow-sm transition hover:bg-zinc-50 sm:inline-flex"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenAuth()}
              className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-2.5 text-[15px] font-medium text-white shadow-md transition hover:bg-zinc-800 active:scale-[0.98]"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Hero Content */}
        <section className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 py-16 text-center">
          <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 sm:text-6xl sm:leading-[1.12]">
            <span className="block">
              Build a Clean <span className="text-indigo-600">Resume</span>
            </span>
            <span className="block">That Gets You Hired.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Write in a focused split-screen workspace, enhance bullet points with one-click AI,
            and export crisp, selectable A4 PDFs.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onOpenAuth()}
              className="inline-flex items-center gap-2.5 rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-zinc-950/15 transition hover:bg-zinc-800 active:scale-[0.98]"
            >
              <span>Start Building Free</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#templates"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-7 py-3.5 text-sm font-semibold text-zinc-800 shadow-sm transition hover:border-zinc-300 hover:bg-zinc-50"
            >
              Explore Templates
            </a>
          </div>
        </section>

        {/* Smooth bottom fade into white sections */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-40 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Bento Features Section */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Built for Modern Resumes
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 1: Sage Teal */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b9b99] via-[#9abcb9] to-[#d8e4e1] p-6 shadow-sm transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#274c4a] text-white shadow-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-zinc-950">
              One-Click AI Writing
            </h3>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-900/90">
              Generate tailored professional summaries and rewrite weak bullet points with strong
              action verbs in one click.
            </p>
          </div>

          {/* Card 2: Deep Navy-Slate */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c1824] via-[#142434] to-[#1e3347] p-6 text-white shadow-lg transition hover:shadow-xl">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-zinc-950 shadow-sm">
              <LayoutTemplate className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">
              Live A4 Split Workspace
            </h3>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-200">
              Edit in a distraction-free dark-mode form on the left while watching your crisp
              white A4 sheet update live on the right.
            </p>
          </div>

          {/* Card 3: Warm Saharan Sand */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#c99b7b] via-[#dfb99c] to-[#f2e2d4] p-6 shadow-sm transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#6f442a] text-white shadow-sm">
              <Cloud className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-zinc-950">
              Auto-Save to Cloud
            </h3>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-900/90">
              Manage multiple role-specific resumes with instant debounced sync to your private
              Firestore workspace.
            </p>
          </div>

          {/* Card 4: Sky Blue Gradient */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#52a6f7] via-[#8fc8fa] to-[#dceeff] p-6 shadow-sm transition hover:shadow-md md:col-span-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1255a3] text-white shadow-sm">
              <Printer className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-zinc-950">
              Print-Safe, Selectable A4 PDF Export
            </h3>
            <p className="mt-1.5 max-w-xl text-sm font-medium leading-relaxed text-zinc-900/90">
              Dedicated <code className="rounded bg-zinc-950/10 px-1.5 py-0.5 text-xs font-semibold text-zinc-950">@media print</code>{' '}
              styling strips away the editor UI and exports clean, searchable, selectable text PDFs
              with zero watermarks.
            </p>
          </div>

          {/* Card 5: Soft Coral-Pink */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#f8959e] via-[#f9bdc4] to-[#fbe4e7] p-6 shadow-sm transition hover:shadow-md">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9f2d3b] text-white shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-zinc-950">
              Private &amp; Secure
            </h3>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-zinc-900/90">
              Protected by Google OAuth, strict Firestore owner rules, and server-side AI
              proxying.
            </p>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            {
              value: '96%',
              label: 'ATS Parsing Score',
              bg: 'bg-gradient-to-br from-sky-50/90 to-indigo-100/60 border-sky-200/70',
            },
            {
              value: '3x',
              label: 'Faster Resume Drafting',
              bg: 'bg-gradient-to-br from-white to-zinc-50 border-zinc-200/80',
            },
            {
              value: '100%',
              label: 'Selectable PDF Text',
              bg: 'bg-gradient-to-br from-indigo-50/80 to-purple-100/50 border-indigo-200/70',
            },
            {
              value: '0',
              label: 'Watermarks or Paywalls',
              bg: 'bg-gradient-to-br from-emerald-50/80 to-teal-50/60 border-emerald-200/70',
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-2xl border p-5 shadow-sm ${stat.bg}`}
            >
              <div className="text-3xl font-bold tracking-tight text-zinc-950">{stat.value}</div>
              <div className="mt-1 text-xs font-medium text-zinc-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Template Collection Carousel */}
      <section id="templates" className="overflow-hidden border-y border-zinc-100 bg-zinc-50/70 py-20">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Template Collection
          </h2>
        </div>

        <div className="relative mt-12 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-zinc-50 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-zinc-50 to-transparent sm:w-32" />

          <div className="animate-marquee gap-6 py-4">
            {[...COLLECTION_TEMPLATES, ...COLLECTION_TEMPLATES].map((tpl, idx) => (
              <div
                key={`${tpl.name}-${idx}`}
                className="group relative flex w-[270px] shrink-0 flex-col overflow-hidden rounded-3xl border border-zinc-200/90 bg-white p-3.5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:w-[300px]"
              >
                <div className="relative aspect-[210/297] w-full overflow-hidden rounded-2xl border border-zinc-100 bg-zinc-50">
                  <img
                    src={tpl.image}
                    alt={`${tpl.name} resume template`}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>
                <div className="mt-3.5 flex items-center justify-between gap-2 px-1">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-zinc-950">{tpl.name}</h3>
                    <p className="truncate text-xs text-zinc-500">{tpl.tag}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenAuth(tpl.id)}
                    className="shrink-0 rounded-full bg-zinc-950 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-zinc-800"
                  >
                    Use Template
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-950 sm:text-4xl">
            Three Simple Steps
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Sign in with Google',
              desc: 'Instant one-click authentication with private Firestore cloud storage.',
            },
            {
              step: '02',
              title: 'Draft & Enhance with AI',
              desc: 'Fill in your roles and use AI to sharpen your summary and bullet points.',
            },
            {
              step: '03',
              title: 'Export Crisp A4 PDF',
              desc: 'Pick Classic or Modern and export a clean, selectable-text PDF.',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-bold text-zinc-950">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-950">
          Common Questions
        </h2>
        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border border-zinc-200 bg-white px-5 py-4 transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between text-left text-sm font-semibold text-zinc-950"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-zinc-500 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="rounded-3xl bg-zinc-950 px-8 py-14 text-center text-white shadow-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to Get Hired?
          </h2>
          <button
            type="button"
            onClick={() => onOpenAuth()}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg transition hover:bg-zinc-200 active:scale-[0.98]"
          >
            <span>Continue with Google</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-zinc-50/70">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-950 text-white">
                <FileText className="h-4 w-4" />
              </div>
              <span className="text-base font-bold text-zinc-950">Resumer</span>
            </div>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-zinc-500">
              Minimalist AI Resume Builder with live A4 preview, cloud sync, and selectable PDF
              export.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm font-medium text-zinc-600">
            <a href="#features" className="transition hover:text-zinc-950">
              Features
            </a>
            <a href="#templates" className="transition hover:text-zinc-950">
              Templates
            </a>
            <a href="#how-it-works" className="transition hover:text-zinc-950">
              How it works
            </a>
            <a href="#faq" className="transition hover:text-zinc-950">
              FAQ
            </a>
          </div>
        </div>

        <div className="border-t border-zinc-200/80 py-5 text-center text-xs text-zinc-500">
          © {new Date().getFullYear()} Resumer. Built for modern job seekers.
        </div>
      </footer>
    </div>
  );
}
