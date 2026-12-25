import { useState, useCallback, useMemo, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useAuth } from './hooks/useAuth';
import { useResumes } from './hooks/useResumes';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { DashboardHome } from './components/DashboardHome';
import { Header } from './components/Header';
import { EditorPanel } from './components/EditorPanel';
import { PreviewPanel } from './components/PreviewPanel';
import type { ResumeData, TemplateType } from './lib/schema';

export default function App() {
  const { user, loading: authLoading, signInWithGoogle, signOut } = useAuth();
  const {
    resumes,
    activeResume,
    activeId,
    setActiveId,
    loading: resumesLoading,
    saveStatus,
    createResume,
    deleteResume,
    saveResumeDebounced,
    saveResumeNow,
  } = useResumes(user);

  const [showAuth, setShowAuth] = useState(
    () => window.location.pathname === '/auth'
  );
  const [pendingTemplate, setPendingTemplate] = useState<TemplateType | null>(null);
  const [view, setView] = useState<'dashboard' | 'editor'>('editor');
  const [editorTab, setEditorTab] = useState<'content' | 'templates'>('content');
  const [activeSection, setActiveSection] = useState('personal');
  const [draftOverrides, setDraftOverrides] = useState<Record<string, ResumeData>>({});

  useEffect(() => {
    const onPopState = () => {
      setShowAuth(window.location.pathname === '/auth');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (user && window.location.pathname === '/auth') {
      window.history.replaceState({}, '', '/');
      setShowAuth(false);
    }
  }, [user]);

  const openAuthPage = useCallback((template?: TemplateType) => {
    if (template) {
      setPendingTemplate(template);
    }
    if (window.location.pathname !== '/auth') {
      window.history.pushState({}, '', '/auth');
    }
    setShowAuth(true);
  }, []);

  const closeAuthPage = useCallback(() => {
    if (window.location.pathname === '/auth') {
      window.history.pushState({}, '', '/');
    }
    setShowAuth(false);
  }, []);

  const notify = useCallback(
    (type: 'error' | 'success' | 'warning', message: string) => {
      if (type === 'success') toast.success(message);
      else if (type === 'warning') toast.warn(message);
      else toast.error(message);
    },
    []
  );

  const currentData = useMemo(() => {
    if (!activeResume) return null;
    return draftOverrides[activeResume.id] ?? activeResume;
  }, [activeResume, draftOverrides]);

  const handleEditorChange = useCallback(
    (nextData: ResumeData) => {
      if (!activeId) return;
      setDraftOverrides((prev) => ({ ...prev, [activeId]: nextData }));
      saveResumeDebounced(activeId, nextData);
    },
    [activeId, saveResumeDebounced]
  );

  const handleTemplateChange = useCallback(
    (template: TemplateType) => {
      if (!activeId || !currentData) return;
      const updated: ResumeData = { ...currentData, template };
      setDraftOverrides((prev) => ({ ...prev, [activeId]: updated }));
      saveResumeNow(activeId, updated);
    },
    [activeId, currentData, saveResumeNow]
  );

  const handleExportPdf = useCallback(() => {
    window.print();
  }, []);

  const handleShare = useCallback(async () => {
    const shareTitle = currentData?.title || 'My Resume';
    const shareUrl = window.location.origin;
    try {
      if (navigator.share) {
        await navigator.share({
          title: shareTitle,
          text: `Check out my resume built with Resumer`,
          url: shareUrl,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        toast.success('Link copied to clipboard.');
      }
    } catch {
      toast.info('Share canceled.');
    }
  }, [currentData?.title]);

  const handleCreateFromDashboard = useCallback(
    async (template?: TemplateType) => {
      const id = await createResume(template);
      if (id) {
        setEditorTab('content');
        setActiveSection('personal');
        setView('editor');
      }
    },
    [createResume]
  );

  const handleUseTemplateFromDashboard = useCallback(
    async (template: TemplateType) => {
      if (activeId && currentData) {
        handleTemplateChange(template);
        setEditorTab('content');
        setView('editor');
        return;
      }
      await handleCreateFromDashboard(template);
    },
    [activeId, currentData, handleTemplateChange, handleCreateFromDashboard]
  );

  useEffect(() => {
    if (user && pendingTemplate && activeId && currentData) {
      handleTemplateChange(pendingTemplate);
      setPendingTemplate(null);
      setEditorTab('content');
      setView('editor');
    }
  }, [user, pendingTemplate, activeId, currentData, handleTemplateChange]);

  const toastPortal = (
    <ToastContainer
      position="bottom-right"
      autoClose={4000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      theme="light"
    />
  );

  if (authLoading) {
    return (
      <>
        <div className="flex min-h-screen items-center justify-center bg-white text-zinc-500">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
        </div>
        {toastPortal}
      </>
    );
  }

  if (!user) {
    return (
      <>
        {showAuth ? (
          <AuthPage onSignIn={signInWithGoogle} onBack={closeAuthPage} />
        ) : (
          <LandingPage onOpenAuth={openAuthPage} />
        )}
        {toastPortal}
      </>
    );
  }

  if (resumesLoading || !activeResume || !currentData) {
    return (
      <>
        <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-white text-sm text-zinc-500">
          <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
          <span>Loading your workspace...</span>
        </div>
        {toastPortal}
      </>
    );
  }

  if (view === 'dashboard') {
    return (
      <>
        <DashboardHome
          user={user}
          resumes={resumes}
          activeId={activeId}
          onOpenResume={(id) => {
            setActiveId(id);
            setView('editor');
          }}
          onCreateResume={handleCreateFromDashboard}
          onUseTemplate={handleUseTemplateFromDashboard}
          onDeleteResume={deleteResume}
          onOpenEditor={() => setView('editor')}
          onSignOut={signOut}
        />
        {toastPortal}
      </>
    );
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white text-zinc-900 print:h-auto print:overflow-visible print:bg-white">
      <Header
        user={user}
        resumes={resumes}
        activeId={activeId}
        saveStatus={saveStatus}
        onSelectResume={setActiveId}
        onCreateResume={() => {
          createResume();
        }}
        onDeleteResume={deleteResume}
        onGoHome={() => setView('dashboard')}
        onOpenTemplates={() => setEditorTab('templates')}
        onShare={handleShare}
        onExportPdf={handleExportPdf}
        onSignOut={signOut}
      />

      <main className="flex flex-1 flex-col overflow-hidden lg:flex-row print:block print:overflow-visible">
        <EditorPanel
          resume={{ ...activeResume, ...currentData }}
          activeTemplate={currentData.template}
          activeTab={editorTab}
          activeSection={activeSection}
          onTabChange={setEditorTab}
          onSectionChange={setActiveSection}
          onChange={handleEditorChange}
          onChangeTemplate={handleTemplateChange}
          onNotify={notify}
        />
        <PreviewPanel data={currentData} />
      </main>

      {toastPortal}
    </div>
  );
}
