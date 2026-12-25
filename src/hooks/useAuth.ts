import { useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { toast } from 'react-toastify';
import { auth, googleProvider, isFirebaseConfigured } from '../lib/firebase';

function formatAuthError(err: unknown): { type: 'info' | 'error'; message: string } {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: string }).code)
      : '';

  if (code === 'auth/cancelled-popup-request' || code === 'auth/popup-closed-by-user') {
    return { type: 'info', message: 'Sign-in popup was closed. Click Continue with Google to try again.' };
  }
  if (code === 'auth/popup-blocked') {
    return { type: 'error', message: 'Pop-up was blocked by your browser. Please allow pop-ups for this site.' };
  }
  const message = err instanceof Error ? err.message : 'Google sign-in failed.';
  return { type: 'error', message };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const signInWithGoogle = useCallback(async () => {
    if (!isFirebaseConfigured) {
      toast.error('Firebase environment variables are missing. Check .env.');
      return;
    }
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const { type, message } = formatAuthError(err);
      if (type === 'info') {
        toast.info(message);
      } else {
        toast.error(message);
      }
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      await firebaseSignOut(auth);
      toast.success('Signed out.');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Sign out failed.';
      toast.error(message);
    }
  }, []);

  return {
    user,
    loading,
    signInWithGoogle,
    signOut,
    isConfigured: isFirebaseConfigured,
  };
}
