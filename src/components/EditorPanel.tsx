import { useEffect, useState, type ChangeEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Briefcase,
  Check,
  ChevronDown,
  FolderGit2,
  GraduationCap,
  Heart,
  Languages,
  LayoutTemplate,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  User as UserIcon,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import classicResumeImg from '../../templates/classic-resume.jpg';
import executiveResumeImg from '../../templates/executive-resume.jpg';
import modernResumeImg from '../../templates/modern-resume.jpg';
import templateOneImg from '../../templates/template1.jpg';
import templateTwoImg from '../../templates/template2.jpg';
import {
  createEmptyEducation,
  createEmptyExperience,
  createEmptyLanguage,
  createEmptyProject,
  createEmptyReference,
  ResumeDataSchema,
  TEMPLATE_META,
  type ResumeData,
  type ResumeDocument,
  type TemplateType,
} from '../lib/schema';
import { AiRewriteButton } from './AiRewriteButton';

interface EditorPanelProps {
  resume: ResumeDocument;
  activeTemplate: TemplateType;
  activeTab: 'content' | 'templates';
  activeSection: string;
  onTabChange: (tab: 'content' | 'templates') => void;
  onSectionChange: (sectionId: string) => void;
  onChange: (data: ResumeData) => void;
  onChangeTemplate: (template: TemplateType) => void;
  onNotify: (type: 'error' | 'success' | 'warning', message: string) => void;
}

const TEMPLATE_IMAGES: Record<TemplateType, string> = {
  classic: classicResumeImg,
  executive: executiveResumeImg,
  modern: modernResumeImg,
  creative: templateOneImg,
  amber: templateTwoImg,
};

const inputClass =
  'h-12 w-full rounded-xl border border-zinc-300 bg-white px-3.5 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-500/15';
const textareaClass =
  'w-full rounded-xl border border-zinc-300 bg-white px-3.5 py-3 text-sm font-medium text-zinc-950 placeholder:text-zinc-400 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-500/15';
const notchedLabelClass =
  'pointer-events-none absolute -top-2.5 left-3 z-10 bg-white px-1.5 text-xs font-semibold text-zinc-700';
const sectionCardClass = 'rounded-2xl border border-zinc-200 bg-white p-5';

function NotchedField({
  label,
  className = '',
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`relative ${className}`}>
      <span className={notchedLabelClass}>{label}</span>
      {children}
    </div>
  );
}

function SectionAccordion({
  id,
  title,
  icon,
  isOpen,
  onToggle,
  action,
  children,
}: {
  id: string;
  title: string;
  icon: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div id={`section-${id}`} className={sectionCardClass}>
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onToggle}
          className="flex flex-1 items-center justify-between gap-2 text-left"
        >
          <span className="flex items-center gap-2.5 text-base font-bold text-zinc-950">
            {icon}
            <span>{title}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-zinc-500 transition-transform duration-300 ease-in-out ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
        {isOpen && action ? <div className="ml-2 shrink-0">{action}</div> : null}
      </div>
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="pt-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

const TEMPLATE_SECTIONS: Record<
  TemplateType,
  {
    hasJobTitle: boolean;
    hasPhoto: boolean;
    hasSummary: boolean;
    summaryLabel: string;
    hasProjects: boolean;
    hasLanguages: boolean;
    hasReferences: boolean;
    hasInterests: boolean;
    skillsLabel: string;
  }
> = {
  classic: {
    hasJobTitle: false,
    hasPhoto: false,
    hasSummary: true,
    summaryLabel: 'Executive Summary',
    hasProjects: false,
    hasLanguages: false,
    hasReferences: false,
    hasInterests: false,
    skillsLabel: 'Skills & Leadership',
  },
  executive: {
    hasJobTitle: true,
    hasPhoto: false,
    hasSummary: true,
    summaryLabel: 'Summary',
    hasProjects: false,
    hasLanguages: false,
    hasReferences: false,
    hasInterests: false,
    skillsLabel: 'Skills',
  },
  modern: {
    hasJobTitle: true,
    hasPhoto: false,
    hasSummary: true,
    summaryLabel: 'Summary',
    hasProjects: true,
    hasLanguages: false,
    hasReferences: false,
    hasInterests: false,
    skillsLabel: 'Skills',
  },
  creative: {
    hasJobTitle: true,
    hasPhoto: true,
    hasSummary: true,
    summaryLabel: 'Profile',
    hasProjects: false,
    hasLanguages: true,
    hasReferences: false,
    hasInterests: false,
    skillsLabel: 'Expertise',
  },
  amber: {
    hasJobTitle: true,
    hasPhoto: true,
    hasSummary: false,
    summaryLabel: 'Summary',
    hasProjects: false,
    hasLanguages: false,
    hasReferences: true,
    hasInterests: true,
    skillsLabel: 'Skills',
  },
};

export function EditorPanel({
  resume,
  activeTemplate,
  activeTab,
  activeSection,
  onTabChange,
  onSectionChange,
  onChange,
  onChangeTemplate,
  onNotify,
}: EditorPanelProps) {
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  const config = TEMPLATE_SECTIONS[activeTemplate] ?? TEMPLATE_SECTIONS.modern;

  const { register, control, reset, watch, setValue, getValues } = useForm<ResumeData>({
    resolver: zodResolver(ResumeDataSchema),
    defaultValues: resume,
    mode: 'onChange',
  });

  const {
    fields: expFields,
    append: appendExp,
    remove: removeExp,
  } = useFieldArray({ control, name: 'experience' });

  const {
    fields: projFields,
    append: appendProj,
    remove: removeProj,
  } = useFieldArray({ control, name: 'projects' });

  const {
    fields: eduFields,
    append: appendEdu,
    remove: removeEdu,
  } = useFieldArray({ control, name: 'education' });

  const {
    fields: langFields,
    append: appendLang,
    remove: removeLang,
  } = useFieldArray({ control, name: 'languages' });

  const {
    fields: refFields,
    append: appendRef,
    remove: removeRef,
  } = useFieldArray({ control, name: 'references' });

  useEffect(() => {
    reset({
      ...resume,
      template: activeTemplate,
      languages: resume.languages ?? [],
      references: resume.references ?? [],
      interests: resume.interests ?? [],
    });
  }, [resume.id, reset]);

  useEffect(() => {
    setValue('template', activeTemplate, { shouldDirty: false });
  }, [activeTemplate, setValue]);

  useEffect(() => {
    const subscription = watch((value) => {
      onChange(value as ResumeData);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);

  const watchedSkills = watch('skills') ?? [];
  const watchedInterests = watch('interests') ?? [];
  const watchedJobTitle = watch('personalInfo.jobTitle') ?? '';
  const watchedExperience = watch('experience') ?? [];
  const watchedProjects = watch('projects') ?? [];
  const watchedPhotoUrl = watch('personalInfo.photoUrl') ?? '';

  function handleAiError(message: string, isRateLimit?: boolean) {
    onNotify(isRateLimit ? 'warning' : 'error', message);
  }

  function handlePhotoUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 400_000) {
      onNotify('warning', 'Please choose an image under 400 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setValue('personalInfo.photoUrl', reader.result, { shouldDirty: true });
      }
    };
    reader.readAsDataURL(file);
  }

  function handleAddTag(
    field: 'skills' | 'interests',
    raw: string,
    clearFn: (val: string) => void
  ) {
    const trimmed = raw.trim().replace(/,$/, '');
    if (!trimmed) return;
    const current = getValues(field) ?? [];
    if (!current.includes(trimmed)) {
      setValue(field, [...current, trimmed], { shouldDirty: true });
    }
    clearFn('');
  }

  function handleTagKeyDown(
    e: KeyboardEvent<HTMLInputElement>,
    field: 'skills' | 'interests',
    value: string,
    clearFn: (val: string) => void
  ) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      handleAddTag(field, value, clearFn);
    }
  }

  function handleRemoveTag(field: 'skills' | 'interests', index: number) {
    const current = getValues(field) ?? [];
    setValue(
      field,
      current.filter((_, idx) => idx !== index),
      { shouldDirty: true }
    );
  }

  function addBullet(path: `experience.${number}.bullets` | `projects.${number}.bullets`) {
    const current = getValues(path) ?? [];
    setValue(path, [...current, ''], { shouldDirty: true });
  }

  function removeBullet(
    path: `experience.${number}.bullets` | `projects.${number}.bullets`,
    bulletIndex: number
  ) {
    const current = getValues(path) ?? [];
    const next = current.filter((_, idx) => idx !== bulletIndex);
    setValue(path, next.length > 0 ? next : [''], { shouldDirty: true });
  }

  return (
    <aside className="no-print flex w-full overflow-hidden border-r border-zinc-200 bg-white lg:w-1/2">
      {/* Main Pure White Form Area */}
      <div className="flex-1 overflow-y-auto bg-white p-6">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-zinc-950">Customize</h2>
          <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-100 p-1 text-xs">
            <button
              type="button"
              onClick={() => onTabChange('content')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-semibold transition ${
                activeTab === 'content'
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Content</span>
            </button>
            <button
              type="button"
              onClick={() => onTabChange('templates')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-semibold transition ${
                activeTab === 'templates'
                  ? 'bg-white text-zinc-950 shadow-sm'
                  : 'text-zinc-700 hover:text-zinc-950'
              }`}
            >
              <LayoutTemplate className="h-3.5 w-3.5" />
              <span>Templates</span>
            </button>
          </div>
        </div>

        {activeTab === 'templates' ? (
          <div className="space-y-4 pb-10">
            <p className="text-sm font-medium text-zinc-700">
              Select a template. Editor fields adapt automatically to match the chosen design.
            </p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TEMPLATE_META.map((tpl) => {
                const isSelected = activeTemplate === tpl.id;
                return (
                  <div
                    key={tpl.id}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-white p-3 text-left transition ${
                      isSelected
                        ? 'border-blue-600 ring-2 ring-blue-600/25 shadow-md'
                        : 'border-zinc-200 hover:border-zinc-300 hover:shadow-md'
                    }`}
                  >
                    <div className="relative aspect-[210/297] w-full overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                      <img
                        src={TEMPLATE_IMAGES[tpl.id]}
                        alt={`${tpl.name} template preview`}
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.02]"
                      />
                      {isSelected && (
                        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white shadow">
                          <Check className="h-3 w-3" /> Active
                        </span>
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-between px-1">
                      <div>
                        <div className="text-sm font-bold text-zinc-950">{tpl.name}</div>
                        <div className="text-xs font-medium text-zinc-600">{tpl.subtitle}</div>
                      </div>
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: tpl.accent }}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setValue('template', tpl.id, { shouldDirty: false });
                        onChangeTemplate(tpl.id);
                        onTabChange('content');
                      }}
                      className={`mt-3 w-full rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isSelected
                          ? 'bg-blue-600 text-white hover:bg-blue-500'
                          : 'bg-zinc-950 text-white hover:bg-blue-600'
                      }`}
                    >
                      {isSelected ? 'Continue Editing' : 'Use Template'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-12">
            {/* Document Title */}
            <NotchedField label="Resume Name">
              <input
                id="resume-title"
                {...register('title')}
                placeholder="e.g. Senior Frontend Engineer"
                className={inputClass}
              />
            </NotchedField>

            {/* Personal Info */}
            <SectionAccordion
              id="personal"
              title="Personal Info"
              icon={<UserIcon className="h-4 w-4 text-blue-600" />}
              isOpen={activeSection === 'personal'}
              onToggle={() => onSectionChange(activeSection === 'personal' ? '' : 'personal')}
            >

              {config.hasPhoto && (
                <div className="mb-5 flex items-center gap-3.5 rounded-xl border border-zinc-200 p-3">
                  {watchedPhotoUrl ? (
                    <img
                      src={watchedPhotoUrl}
                      alt="Profile preview"
                      className="h-14 w-14 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-zinc-100 text-xs font-semibold text-zinc-600">
                      Photo
                    </div>
                  )}
                  <div className="flex-1 space-y-2">
                    <NotchedField label="Photo URL">
                      <input
                        {...register('personalInfo.photoUrl')}
                        placeholder="Paste photo URL or upload below"
                        className="h-10 w-full rounded-xl border border-zinc-300 bg-white px-3 text-xs font-medium text-zinc-900 placeholder:text-zinc-400 outline-none focus:border-blue-600"
                      />
                    </NotchedField>
                    <div className="flex items-center gap-2">
                      <label className="cursor-pointer rounded-full border border-zinc-300 bg-white px-3.5 py-1 text-xs font-semibold text-zinc-800 hover:bg-zinc-50">
                        Upload Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                      {watchedPhotoUrl && (
                        <button
                          type="button"
                          onClick={() =>
                            setValue('personalInfo.photoUrl', '', { shouldDirty: true })
                          }
                          className="text-xs font-medium text-rose-600 hover:underline"
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <NotchedField label="Full Name" className={config.hasJobTitle ? '' : 'sm:col-span-2'}>
                  <input
                    {...register('personalInfo.fullName')}
                    placeholder="Jane Doe"
                    className={inputClass}
                  />
                </NotchedField>
                {config.hasJobTitle && (
                  <NotchedField label="Job Title">
                    <input
                      {...register('personalInfo.jobTitle')}
                      placeholder="Staff Software Engineer"
                      className={inputClass}
                    />
                  </NotchedField>
                )}
                <NotchedField label="Email">
                  <input
                    {...register('personalInfo.email')}
                    placeholder="jane@example.com"
                    className={inputClass}
                  />
                </NotchedField>
                <NotchedField label="Phone">
                  <input
                    {...register('personalInfo.phone')}
                    placeholder="+1 (555) 123-4567"
                    className={inputClass}
                  />
                </NotchedField>
                <NotchedField label="Location / Address">
                  <input
                    {...register('personalInfo.location')}
                    placeholder="San Francisco, CA"
                    className={inputClass}
                  />
                </NotchedField>
                <NotchedField label="LinkedIn">
                  <input
                    {...register('personalInfo.linkedin')}
                    placeholder="linkedin.com/in/janedoe"
                    className={inputClass}
                  />
                </NotchedField>
                <NotchedField label="Website / Portfolio" className="sm:col-span-2">
                  <input
                    {...register('personalInfo.website')}
                    placeholder="janedoe.dev"
                    className={inputClass}
                  />
                </NotchedField>
              </div>
            </SectionAccordion>

            {/* Summary / Profile */}
            {config.hasSummary && (
              <SectionAccordion
                id="summary"
                title={config.summaryLabel}
                icon={<Sparkles className="h-4 w-4 text-violet-600" />}
                isOpen={activeSection === 'summary'}
                onToggle={() => onSectionChange(activeSection === 'summary' ? '' : 'summary')}
                action={
                  <AiRewriteButton
                    mode="summary"
                    context={{
                      jobTitle: watchedJobTitle,
                      skills: watchedSkills,
                      experience: watchedExperience.map((e) => ({
                        role: e.role,
                        company: e.company,
                        bullets: e.bullets,
                      })),
                    }}
                    onResult={(text) => {
                      setValue('summary', text, { shouldDirty: true });
                      onNotify('success', `Generated ${config.summaryLabel.toLowerCase()}.`);
                    }}
                    onError={handleAiError}
                  />
                }
              >
                <NotchedField label={config.summaryLabel}>
                  <textarea
                    {...register('summary')}
                    rows={4}
                    placeholder="Concise 2–3 sentence overview of your experience, core strengths, and impact..."
                    className={`${textareaClass} resize-y`}
                  />
                </NotchedField>
              </SectionAccordion>
            )}

            {/* Experience */}
            <SectionAccordion
              id="experience"
              title={activeTemplate === 'amber' ? 'Job Experience' : 'Experience'}
              icon={<Briefcase className="h-4 w-4 text-emerald-600" />}
              isOpen={activeSection === 'experience'}
              onToggle={() => onSectionChange(activeSection === 'experience' ? '' : 'experience')}
              action={
                <button
                  type="button"
                  onClick={() => appendExp(createEmptyExperience())}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Role</span>
                </button>
              }
            >

              <div className="space-y-4">
                {expFields.map((field, idx) => {
                  const bullets = watchedExperience[idx]?.bullets ?? [''];
                  const targetTitle = [
                    watchedExperience[idx]?.role,
                    watchedExperience[idx]?.company,
                  ]
                    .filter(Boolean)
                    .join(' at ');

                  return (
                    <div
                      key={field.id}
                      className="rounded-xl border border-zinc-200 bg-white p-4"
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                          Role #{idx + 1}
                        </span>
                        <div className="flex items-center gap-2">
                          <AiRewriteButton
                            mode="bullets"
                            context={{ targetTitle, bullets }}
                            onResult={(newBullets) => {
                              setValue(`experience.${idx}.bullets`, newBullets, {
                                shouldDirty: true,
                              });
                              onNotify('success', 'Enhanced experience bullet points.');
                            }}
                            onError={handleAiError}
                          />
                          <button
                            type="button"
                            onClick={() => removeExp(idx)}
                            className="rounded-full p-1.5 text-zinc-500 transition hover:bg-rose-50 hover:text-rose-600"
                            aria-label="Remove experience"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <NotchedField label="Job Title">
                          <input
                            {...register(`experience.${idx}.role`)}
                            placeholder="Job Title"
                            className={inputClass}
                          />
                        </NotchedField>
                        <NotchedField label="Company">
                          <input
                            {...register(`experience.${idx}.company`)}
                            placeholder="Company"
                            className={inputClass}
                          />
                        </NotchedField>
                        <NotchedField label="Location">
                          <input
                            {...register(`experience.${idx}.location`)}
                            placeholder="Location"
                            className={inputClass}
                          />
                        </NotchedField>
                        <div className="grid grid-cols-2 gap-2.5">
                          <NotchedField label="Start">
                            <input
                              {...register(`experience.${idx}.startDate`)}
                              placeholder="Jan 2022"
                              className={inputClass}
                            />
                          </NotchedField>
                          <NotchedField label="End">
                            <input
                              {...register(`experience.${idx}.endDate`)}
                              placeholder="Present"
                              disabled={watchedExperience[idx]?.current}
                              className={`${inputClass} disabled:bg-zinc-100 disabled:text-zinc-400`}
                            />
                          </NotchedField>
                        </div>
                      </div>

                      <label className="mt-3 inline-flex items-center gap-2 text-xs font-medium text-zinc-700">
                        <input
                          type="checkbox"
                          {...register(`experience.${idx}.current`)}
                          className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span>I currently work here</span>
                      </label>

                      <div className="mt-4 space-y-3">
                        {bullets.map((_, bIdx) => (
                          <div key={bIdx} className="flex items-start gap-2">
                            <NotchedField label={`Bullet #${bIdx + 1}`} className="flex-1">
                              <textarea
                                {...register(`experience.${idx}.bullets.${bIdx}`)}
                                rows={2}
                                placeholder="Led migration to TypeScript, reducing runtime errors by 40%..."
                                className={`${textareaClass} resize-y py-2.5 text-sm`}
                              />
                            </NotchedField>
                            <button
                              type="button"
                              onClick={() => removeBullet(`experience.${idx}.bullets`, bIdx)}
                              className="mt-2.5 rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
                              aria-label="Remove bullet"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addBullet(`experience.${idx}.bullets`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-500"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>Add Bullet</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionAccordion>

            {/* Projects (Modern template) */}
            {config.hasProjects && (
              <SectionAccordion
                id="projects"
                title="Projects"
                icon={<FolderGit2 className="h-4 w-4 text-amber-500" />}
                isOpen={activeSection === 'projects'}
                onToggle={() => onSectionChange(activeSection === 'projects' ? '' : 'projects')}
                action={
                  <button
                    type="button"
                    onClick={() => appendProj(createEmptyProject())}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Project</span>
                  </button>
                }
              >

                {projFields.length === 0 ? (
                  <p className="text-sm text-zinc-600">
                    No projects added yet. Click &ldquo;Add Project&rdquo; to highlight key work.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {projFields.map((field, idx) => {
                      const bullets = watchedProjects[idx]?.bullets ?? [''];
                      const targetTitle = [
                        watchedProjects[idx]?.name,
                        watchedProjects[idx]?.role,
                      ]
                        .filter(Boolean)
                        .join(' — ');

                      return (
                        <div
                          key={field.id}
                          className="rounded-xl border border-zinc-200 bg-white p-4"
                        >
                          <div className="mb-4 flex items-center justify-between">
                            <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                              Project #{idx + 1}
                            </span>
                            <div className="flex items-center gap-2">
                              <AiRewriteButton
                                mode="bullets"
                                context={{ targetTitle, bullets }}
                                onResult={(newBullets) => {
                                  setValue(`projects.${idx}.bullets`, newBullets, {
                                    shouldDirty: true,
                                  });
                                  onNotify('success', 'Enhanced project bullet points.');
                                }}
                                onError={handleAiError}
                              />
                              <button
                                type="button"
                                onClick={() => removeProj(idx)}
                                className="rounded-full p-1.5 text-zinc-500 transition hover:bg-rose-50 hover:text-rose-600"
                                aria-label="Remove project"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <NotchedField label="Project Name">
                              <input
                                {...register(`projects.${idx}.name`)}
                                placeholder="Project Name"
                                className={inputClass}
                              />
                            </NotchedField>
                            <NotchedField label="Role / Stack">
                              <input
                                {...register(`projects.${idx}.role`)}
                                placeholder="Your Role / Stack"
                                className={inputClass}
                              />
                            </NotchedField>
                            <NotchedField label="URL">
                              <input
                                {...register(`projects.${idx}.url`)}
                                placeholder="github.com/..."
                                className={inputClass}
                              />
                            </NotchedField>
                            <div className="grid grid-cols-2 gap-2.5">
                              <NotchedField label="Start">
                                <input
                                  {...register(`projects.${idx}.startDate`)}
                                  placeholder="Start"
                                  className={inputClass}
                                />
                              </NotchedField>
                              <NotchedField label="End">
                                <input
                                  {...register(`projects.${idx}.endDate`)}
                                  placeholder="End"
                                  className={inputClass}
                                />
                              </NotchedField>
                            </div>
                          </div>

                          <div className="mt-4 space-y-3">
                            {bullets.map((_, bIdx) => (
                              <div key={bIdx} className="flex items-start gap-2">
                                <NotchedField label={`Bullet #${bIdx + 1}`} className="flex-1">
                                  <textarea
                                    {...register(`projects.${idx}.bullets.${bIdx}`)}
                                    rows={2}
                                    placeholder="Architected real-time sync engine with sub-50ms latency..."
                                    className={`${textareaClass} resize-y py-2.5 text-sm`}
                                  />
                                </NotchedField>
                                <button
                                  type="button"
                                  onClick={() => removeBullet(`projects.${idx}.bullets`, bIdx)}
                                  className="mt-2.5 rounded-full p-1.5 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-800"
                                  aria-label="Remove bullet"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addBullet(`projects.${idx}.bullets`)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-500"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Add Bullet</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </SectionAccordion>
            )}

            {/* Education */}
            <SectionAccordion
              id="education"
              title="Education"
              icon={<GraduationCap className="h-4 w-4 text-sky-600" />}
              isOpen={activeSection === 'education'}
              onToggle={() => onSectionChange(activeSection === 'education' ? '' : 'education')}
              action={
                <button
                  type="button"
                  onClick={() => appendEdu(createEmptyEducation())}
                  className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Education</span>
                </button>
              }
            >

              <div className="space-y-4">
                {eduFields.map((field, idx) => (
                  <div
                    key={field.id}
                    className="rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                        Education #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeEdu(idx)}
                        className="rounded-full p-1.5 text-zinc-500 transition hover:bg-rose-50 hover:text-rose-600"
                        aria-label="Remove education"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <NotchedField label="University / School" className="sm:col-span-2">
                        <input
                          {...register(`education.${idx}.institution`)}
                          placeholder="University / School"
                          className={inputClass}
                        />
                      </NotchedField>
                      <NotchedField label="Degree">
                        <input
                          {...register(`education.${idx}.degree`)}
                          placeholder="B.S."
                          className={inputClass}
                        />
                      </NotchedField>
                      <NotchedField label="Field of Study">
                        <input
                          {...register(`education.${idx}.field`)}
                          placeholder="Computer Science"
                          className={inputClass}
                        />
                      </NotchedField>
                      <div className="grid grid-cols-2 gap-2.5">
                        <NotchedField label="Start">
                          <input
                            {...register(`education.${idx}.startDate`)}
                            placeholder="2018"
                            className={inputClass}
                          />
                        </NotchedField>
                        <NotchedField label="End">
                          <input
                            {...register(`education.${idx}.endDate`)}
                            placeholder="2022"
                            className={inputClass}
                          />
                        </NotchedField>
                      </div>
                      <NotchedField label="GPA / Honors">
                        <input
                          {...register(`education.${idx}.gpa`)}
                          placeholder="3.9 / Magna Cum Laude"
                          className={inputClass}
                        />
                      </NotchedField>
                    </div>
                  </div>
                ))}
              </div>
            </SectionAccordion>

            {/* Skills / Expertise */}
            <SectionAccordion
              id="skills"
              title={config.skillsLabel}
              icon={<Wrench className="h-4 w-4 text-rose-600" />}
              isOpen={activeSection === 'skills'}
              onToggle={() => onSectionChange(activeSection === 'skills' ? '' : 'skills')}
            >
              <div className="flex gap-2.5">
                <NotchedField label={`Add ${config.skillsLabel}`} className="flex-1">
                  <input
                    type="text"
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    onKeyDown={(e) => handleTagKeyDown(e, 'skills', skillInput, setSkillInput)}
                    placeholder="Type a skill and press Enter (e.g. TypeScript, React)"
                    className={inputClass}
                  />
                </NotchedField>
                <button
                  type="button"
                  onClick={() => handleAddTag('skills', skillInput, setSkillInput)}
                  className="h-12 shrink-0 rounded-full border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                >
                  Add
                </button>
              </div>
              {watchedSkills.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {watchedSkills.map((skill, idx) => (
                    <span
                      key={`${skill}-${idx}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800"
                    >
                      <span>{skill}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveTag('skills', idx)}
                        className="text-zinc-500 hover:text-zinc-950"
                        aria-label={`Remove ${skill}`}
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </SectionAccordion>

            {/* Languages (Creative Sidebar template) */}
            {config.hasLanguages && (
              <SectionAccordion
                id="languages"
                title="Languages"
                icon={<Languages className="h-4 w-4 text-teal-600" />}
                isOpen={activeSection === 'languages'}
                onToggle={() => onSectionChange(activeSection === 'languages' ? '' : 'languages')}
                action={
                  <button
                    type="button"
                    onClick={() => appendLang(createEmptyLanguage())}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Language</span>
                  </button>
                }
              >

                {langFields.length === 0 ? (
                  <p className="text-sm text-zinc-600">
                    Add spoken languages with proficiency levels for the sidebar.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {langFields.map((field, idx) => (
                      <div
                        key={field.id}
                        className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3"
                      >
                        <NotchedField label="Language" className="flex-1">
                          <input
                            {...register(`languages.${idx}.name`)}
                            placeholder="English"
                            className={inputClass}
                          />
                        </NotchedField>
                        <input
                          type="range"
                          min={20}
                          max={100}
                          step={10}
                          {...register(`languages.${idx}.level`, { valueAsNumber: true })}
                          className="w-24 accent-teal-600"
                        />
                        <button
                          type="button"
                          onClick={() => removeLang(idx)}
                          className="rounded-full p-1.5 text-zinc-500 hover:bg-rose-50 hover:text-rose-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </SectionAccordion>
            )}

            {/* References (Amber template) */}
            {config.hasReferences && (
              <SectionAccordion
                id="references"
                title="References"
                icon={<Users className="h-4 w-4 text-indigo-600" />}
                isOpen={activeSection === 'references'}
                onToggle={() => onSectionChange(activeSection === 'references' ? '' : 'references')}
                action={
                  <button
                    type="button"
                    onClick={() => appendRef(createEmptyReference())}
                    className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-4 py-1.5 text-xs font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Reference</span>
                  </button>
                }
              >

                {refFields.length === 0 ? (
                  <p className="text-sm text-zinc-600">
                    Add professional references for the sidebar.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {refFields.map((field, idx) => (
                      <div
                        key={field.id}
                        className="rounded-xl border border-zinc-200 bg-white p-4"
                      >
                        <div className="mb-4 flex items-center justify-between">
                          <span className="text-xs font-bold uppercase tracking-wider text-zinc-600">
                            Reference #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeRef(idx)}
                            className="rounded-full p-1.5 text-zinc-500 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <NotchedField label="Full Name" className="sm:col-span-2">
                            <input
                              {...register(`references.${idx}.name`)}
                              placeholder="Full Name"
                              className={inputClass}
                            />
                          </NotchedField>
                          <NotchedField label="Title / Role">
                            <input
                              {...register(`references.${idx}.role`)}
                              placeholder="Engineering Manager"
                              className={inputClass}
                            />
                          </NotchedField>
                          <NotchedField label="Company">
                            <input
                              {...register(`references.${idx}.company`)}
                              placeholder="Company"
                              className={inputClass}
                            />
                          </NotchedField>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </SectionAccordion>
            )}

            {/* Interests (Amber template) */}
            {config.hasInterests && (
              <SectionAccordion
                id="interests"
                title="Interests"
                icon={<Heart className="h-4 w-4 text-pink-600" />}
                isOpen={activeSection === 'interests'}
                onToggle={() => onSectionChange(activeSection === 'interests' ? '' : 'interests')}
              >
                <div className="flex gap-2.5">
                  <NotchedField label="Add Interest" className="flex-1">
                    <input
                      type="text"
                      value={interestInput}
                      onChange={(e) => setInterestInput(e.target.value)}
                      onKeyDown={(e) =>
                        handleTagKeyDown(e, 'interests', interestInput, setInterestInput)
                      }
                      placeholder="Type an interest and press Enter (e.g. Design, Travel)"
                      className={inputClass}
                    />
                  </NotchedField>
                  <button
                    type="button"
                    onClick={() => handleAddTag('interests', interestInput, setInterestInput)}
                    className="h-12 shrink-0 rounded-full border border-zinc-300 bg-white px-5 text-sm font-semibold text-zinc-800 transition hover:bg-zinc-50 hover:text-zinc-950"
                  >
                    Add
                  </button>
                </div>
                {watchedInterests.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {watchedInterests.map((interest, idx) => (
                      <span
                        key={`${interest}-${idx}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-zinc-800"
                      >
                        <span>{interest}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTag('interests', idx)}
                          className="text-zinc-500 hover:text-zinc-950"
                          aria-label={`Remove ${interest}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </SectionAccordion>
            )}
          </div>
        )}
      </div>
    </aside>
  );
}
