'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { FirebaseApp } from 'firebase/app';
import { Auth } from 'firebase/auth';
import { Firestore } from 'firebase/firestore';
import { initializeFirebase } from './index';

type FirebaseContextType = {
  firebaseApp: FirebaseApp;
  auth: Auth;
  firestore: Firestore;
} | null;

const FirebaseContext = createContext<FirebaseContextType>(null);

export const FirebaseProvider = ({ children }: { children: React.ReactNode }) => {
  const firebase = useMemo(() => initializeFirebase(), []);
  return <FirebaseContext.Provider value={firebase}>{children}</FirebaseContext.Provider>;
};

export const useFirebase = (): NonNullable<FirebaseContextType> => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

export const useFirebaseApp = (): FirebaseApp => useFirebase().firebaseApp;
export const useAuth = (): Auth => useFirebase().auth;
export const useFirestore = (): Firestore => useFirebase().firestore;

// These are convenience getters for outside of React components
export const getFirebaseApp = (): FirebaseApp => initializeFirebase().firebaseApp;
export const getAuthService = (): Auth => initializeFirebase().auth;
export const getFirestoreService = (): Firestore => initializeFirebase().firestore;
