'use client';

import { useState, useEffect } from 'react';
import {
  onSnapshot,
  Query,
  DocumentData,
  collection,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  getDocs,
  endBefore,
  limitToLast,
  QuerySnapshot,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

type CollectionData<T> = T[];

interface UseCollectionReturn<T> {
  data: CollectionData<T> | null;
  loading: boolean;
  error: Error | null;
}

export function useCollection<T extends DocumentData>(
  query: Query<T> | null,
  options: { listen: boolean } = { listen: true }
): UseCollectionReturn<T> {
  const [data, setData] = useState<CollectionData<T> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!query) {
      setLoading(false);
      return;
    }
    setLoading(true);

    if (options.listen) {
      const unsubscribe = onSnapshot(
        query,
        (snapshot: QuerySnapshot<T>) => {
          const docs = snapshot.docs.map(
            (doc) => ({ ...doc.data(), id: doc.id } as T)
          );
          setData(docs);
          setLoading(false);
        },
        (err) => {
          console.error("useCollection snapshot error:", err);
          const permissionError = new FirestorePermissionError({
            path: 'collection-query',
            operation: 'list',
          });
          errorEmitter.emit('permission-error', permissionError);
          setError(permissionError);
          setLoading(false);
        }
      );
      return () => unsubscribe();
    } else {
      getDocs(query)
        .then((snapshot) => {
          const docs = snapshot.docs.map(
            (doc) => ({ ...doc.data(), id: doc.id } as T)
          );
          setData(docs);
          setLoading(false);
        })
        .catch((err) => {
          console.error("useCollection getDocs error:", err);
          const permissionError = new FirestorePermissionError({
            path: 'collection-query',
            operation: 'list',
          });
          errorEmitter.emit('permission-error', permissionError);
          setError(permissionError);
          setLoading(false);
        });
    }
  }, [query, options.listen]);

  return { data, loading, error };
}
