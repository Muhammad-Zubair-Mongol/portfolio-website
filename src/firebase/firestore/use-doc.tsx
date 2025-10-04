'use client';

import { useState, useEffect } from 'react';
import {
  onSnapshot,
  DocumentReference,
  DocumentData,
  getDoc,
  DocumentSnapshot,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface UseDocReturn<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

export function useDoc<T extends DocumentData>(
  docRef: DocumentReference<T> | null,
  options: { listen: boolean } = { listen: true }
): UseDocReturn<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!docRef) {
      setLoading(false);
      return;
    }
    setLoading(true);

    if (options.listen) {
      const unsubscribe = onSnapshot(
        docRef,
        (snapshot: DocumentSnapshot<T>) => {
          if (snapshot.exists()) {
            setData({ ...snapshot.data(), id: snapshot.id } as T);
          } else {
            setData(null);
          }
          setLoading(false);
        },
        (err) => {
          console.error("useDoc snapshot error: ", err);
          const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'get',
          });
          errorEmitter.emit('permission-error', permissionError);
          setError(permissionError);
          setLoading(false);
        }
      );
      return () => unsubscribe();
    } else {
      getDoc(docRef)
        .then((snapshot) => {
          if (snapshot.exists()) {
            setData({ ...snapshot.data(), id: snapshot.id } as T);
          } else {
            setData(null);
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error("useDoc getDoc error: ", err);
           const permissionError = new FirestorePermissionError({
            path: docRef.path,
            operation: 'get',
          });
          errorEmitter.emit('permission-error', permissionError);
          setError(err);
          setLoading(false);
        });
    }
  }, [docRef, options.listen]);

  return { data, loading, error };
}
