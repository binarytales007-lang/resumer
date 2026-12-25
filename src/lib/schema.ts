import { z } from 'zod';

export const TemplateTypeSchema = z.enum([
  'classic',
  'modern',
  'executive',
  'creative',
  'amber',
]);
export type TemplateType = z.infer<typeof TemplateTypeSchema>;

export const TEMPLATE_META: Array<{
  id: TemplateType;
  name: string;
  subtitle: string;
  accent: string;
}> = [
  { id: 'classic', name: 'Classic', subtitle: 'Traditional Serif', accent: '#18181b' },
  { id: 'executive', name: 'Executive', subtitle: 'Forest Green Header', accent: '#1d3c28' },
  { id: 'modern', name: 'Modern', subtitle: 'Clean Emerald Tech', accent: '#107c57' },
  { id: 'creative', name: 'Creative', subtitle: 'Dark Navy Sidebar', accent: '#112132' },
  { id: 'amber', name: 'Amber', subtitle: 'Yellow Editorial', accent: '#eab308' },
];

export const PersonalInfoSchema = z.object({
  fullName: z.string(),
  jobTitle: z.string(),
  email: z.string(),
  phone: z.string(),
  location: z.string(),
  website: z.string(),
  linkedin: z.string(),
  photoUrl: z.string().optional(),
});

export const ExperienceItemSchema = z.object({
  id: z.string(),
  company: z.string(),
  role: z.string(),
  location: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  current: z.boolean(),
  bullets: z.array(z.string()),
});

export const ProjectItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  url: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  bullets: z.array(z.string()),
});

export const EducationItemSchema = z.object({
  id: z.string(),
  institution: z.string(),
  degree: z.string(),
  field: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  gpa: z.string(),
});

export const LanguageItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  level: z.number().min(0).max(100),
});

export const ReferenceItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  company: z.string(),
});

export const ResumeDataSchema = z.object({
  title: z.string().min(1, 'Resume title is required'),
  template: TemplateTypeSchema,
  personalInfo: PersonalInfoSchema,
  summary: z.string(),
  experience: z.array(ExperienceItemSchema),
  projects: z.array(ProjectItemSchema),
  education: z.array(EducationItemSchema),
  skills: z.array(z.string()),
  languages: z.array(LanguageItemSchema).optional(),
  references: z.array(ReferenceItemSchema).optional(),
  interests: z.array(z.string()).optional(),
  createdAt: z.number(),
  updatedAt: z.number(),
});

export type PersonalInfo = z.infer<typeof PersonalInfoSchema>;
export type ExperienceItem = z.infer<typeof ExperienceItemSchema>;
export type ProjectItem = z.infer<typeof ProjectItemSchema>;
export type EducationItem = z.infer<typeof EducationItemSchema>;
export type LanguageItem = z.infer<typeof LanguageItemSchema>;
export type ReferenceItem = z.infer<typeof ReferenceItemSchema>;
export type ResumeData = z.infer<typeof ResumeDataSchema>;

export interface ResumeDocument extends ResumeData {
  id: string;
}

export function createId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2, 11);
}

export function createEmptyExperience(): ExperienceItem {
  return {
    id: createId(),
    company: '',
    role: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    bullets: [''],
  };
}

export function createEmptyProject(): ProjectItem {
  return {
    id: createId(),
    name: '',
    role: '',
    url: '',
    startDate: '',
    endDate: '',
    bullets: [''],
  };
}

export function createEmptyEducation(): EducationItem {
  return {
    id: createId(),
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    gpa: '',
  };
}

export function createEmptyLanguage(): LanguageItem {
  return {
    id: createId(),
    name: '',
    level: 80,
  };
}

export function createEmptyReference(): ReferenceItem {
  return {
    id: createId(),
    name: '',
    role: '',
    company: '',
  };
}

export function createDefaultResume(
  fullName?: string | null,
  email?: string | null
): ResumeData {
  const now = Date.now();
  return {
    title: 'Untitled Resume',
    template: 'modern',
    personalInfo: {
      fullName: fullName ?? '',
      jobTitle: '',
      email: email ?? '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      photoUrl: '',
    },
    summary: '',
    experience: [createEmptyExperience()],
    projects: [],
    education: [createEmptyEducation()],
    skills: [],
    languages: [],
    references: [],
    interests: [],
    createdAt: now,
    updatedAt: now,
  };
}
