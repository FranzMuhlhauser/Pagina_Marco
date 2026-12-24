
'use client';

import React, { createContext, useContext, ReactNode, useMemo, DependencyList } from 'react';
import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import { FirebaseErrorListener } from '@/components/FirebaseErrorListener';

// Define the shape of the Firebase context
interface FirebaseContextState {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
}

// Create the React Context
const FirebaseContext = createContext<FirebaseContextState | undefined>(undefined);

/**
 * A client-side provider that initializes Firebase and makes the SDK instances
 * available to all descendant components.
 */
export const FirebaseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Memoize Firebase services to prevent re-initialization on re-renders
  const firebaseServices = useMemo(() => {
    // Check if Firebase has already been initialized
    const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

    return {
      firebaseApp: app,
      auth: getAuth(app),
      firestore: getFirestore(app),
    };
  }, []);

  return (
    <FirebaseContext.Provider value={firebaseServices}>
       <FirebaseErrorListener />
      {children}
    </FirebaseContext.Provider>
  );
};

// Custom hook to easily access the Firebase context
const useFirebase = (): FirebaseContextState => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider.');
  }
  return context;
};

/** Hook to access Firebase Auth instance. */
export const useAuth = (): Auth => {
  return useFirebase().auth;
};

/** Hook to access Firestore instance. */
export const useFirestore = (): Firestore => {
  return useFirebase().firestore;
};

/** Hook to access Firebase App instance. */
export const useFirebaseApp = (): FirebaseApp => {
  return useFirebase().firebaseApp;
};

type MemoFirebase <T> = T & {__memo?: boolean};

export function useMemoFirebase<T>(factory: () => T, deps: DependencyList): T | (MemoFirebase<T>) {
  const memoized = useMemo(factory, deps);
  
  if(typeof memoized !== 'object' || memoized === null) return memoized;
  if(memoized instanceof Promise) return memoized;

  try {
    (memoized as MemoFirebase<T>).__memo = true;
  } catch (error) {
    console.error('Failed to mark memoized Firebase value:', error);
  }
  
  return memoized;
}
