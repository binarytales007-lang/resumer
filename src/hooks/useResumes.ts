import { useEffect, useState, useCallback, useRef } from 'react';
import {
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  deleteDoc,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { toast } from 'react-toastify';
import { db } from '../lib/firebase';
import {
  createDefaultResume,
  createId,
  type ResumeData,
  type ResumeDocument,
  type TemplateType,
} from '../lib/schema';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

function sanitizeResumePayload(data: ResumeData): ResumeData {
  return {
    title: data.title ?? 'Untitled Resume',
    template: data.template,
    personalInfo: {
      fullName: data.personalInfo?.fullName ?? '',
      jobTitle: data.personalInfo?.jobTitle ?? '',
      email: data.personalInfo?.email ?? '',
      phone: data.personalInfo?.phone ?? '',
      location: data.personalInfo?.location ?? '',
      website: data.personalInfo?.website ?? '',
      linkedin: data.personalInfo?.linkedin ?? '',
      photoUrl: data.personalInfo?.photoUrl ?? '',
    },
    summary: data.summary ?? '',
    experience: data.experience ?? [],
    projects: data.projects ?? [],
    education: data.education ?? [],
    skills: data.skills ?? [],
    languages: data.languages ?? [],
    references: data.references ?? [],
    interests: data.interests ?? [],
    createdAt: typeof data.createdAt === 'number' ? data.createdAt : Date.now(),
    updatedAt: Date.now(),
  };
}

function handleSaveError(err: unknown) {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code)
      : '';
  if (code === 'permission-denied') {
    toast.error(
      'Save blocked by Firestore rules. Please publish the updated firestore.rules allowing all 5 templates.'
    );
  } else {
    toast.error('Failed to save changes to Firestore.');
  }
}

export function useResumes(user: User | null) {
  const [resumes, setResumes] = useState<ResumeDocument[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const saveTimerRef = useRef<number | null>(null);
  const creatingInitialRef = useRef(false);

  useEffect(() => {
    if (!user) {
      setResumes([]);
      setActiveId(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const resumesCol = collection(db, 'users', user.uid, 'resumes');
    const q = query(resumesCol, orderBy('updatedAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      async (snapshot) => {
        const list: ResumeDocument[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as ResumeData),
        }));

        if (list.length === 0 && !creatingInitialRef.current) {
          creatingInitialRef.current = true;
          const newId = createId();
          const initial = createDefaultResume(user.displayName, user.email);
          try {
            await setDoc(doc(db, 'users', user.uid, 'resumes', newId), initial);
            setActiveId(newId);
          } finally {
            creatingInitialRef.current = false;
          }
          return;
        }

        setResumes(list);
        setActiveId((prev) => {
          if (prev && list.some((r) => r.id === prev)) return prev;
          return list[0]?.id ?? null;
        });
        setLoading(false);
      },
      () => {
        setLoading(false);
        setSaveStatus('error');
      }
    );

    return unsubscribe;
  }, [user]);

  useEffect(() => {
    return () => {
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  const createResume = useCallback(
    async (template?: TemplateType) => {
      if (!user) return null;
      const newId = createId();
      const data = createDefaultResume(user.displayName, user.email);
      data.title = `Resume ${resumes.length + 1}`;
      if (template) {
        data.template = template;
      }
      setSaveStatus('saving');
      try {
        await setDoc(doc(db, 'users', user.uid, 'resumes', newId), data);
        setActiveId(newId);
        setSaveStatus('saved');
        return newId;
      } catch {
        setSaveStatus('error');
        return null;
      }
    },
    [user, resumes.length]
  );

  const deleteResume = useCallback(
    async (resumeId: string) => {
      if (!user || resumes.length <= 1) return;
      setSaveStatus('saving');
      try {
        await deleteDoc(doc(db, 'users', user.uid, 'resumes', resumeId));
        setSaveStatus('saved');
      } catch {
        setSaveStatus('error');
      }
    },
    [user, resumes.length]
  );

  const saveResumeDebounced = useCallback(
    (resumeId: string, data: ResumeData) => {
      if (!user) return;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
      }
      setSaveStatus('saving');

      saveTimerRef.current = window.setTimeout(async () => {
        try {
          const payload = sanitizeResumePayload(data);
          await setDoc(doc(db, 'users', user.uid, 'resumes', resumeId), payload, {
            merge: true,
          });
          setSaveStatus('saved');
        } catch (err) {
          setSaveStatus('error');
          handleSaveError(err);
        }
      }, 650);
    },
    [user]
  );

  const saveResumeNow = useCallback(
    async (resumeId: string, data: ResumeData) => {
      if (!user) return;
      if (saveTimerRef.current !== null) {
        window.clearTimeout(saveTimerRef.current);
        saveTimerRef.current = null;
      }
      setSaveStatus('saving');
      try {
        const payload = sanitizeResumePayload(data);
        await setDoc(doc(db, 'users', user.uid, 'resumes', resumeId), payload, {
          merge: true,
        });
        setSaveStatus('saved');
      } catch (err) {
        setSaveStatus('error');
        handleSaveError(err);
      }
    },
    [user]
  );

  const activeResume = resumes.find((r) => r.id === activeId) ?? null;

  return {
    resumes,
    activeResume,
    activeId,
    setActiveId,
    loading,
    saveStatus,
    createResume,
    deleteResume,
    saveResumeDebounced,
    saveResumeNow,
  };
}
