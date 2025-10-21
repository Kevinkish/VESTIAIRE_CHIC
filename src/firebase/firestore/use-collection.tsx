'use client';
import * as React from 'react';
import type {
  Firestore,
  Query,
  DocumentData,
  FirestoreError,
  QuerySnapshot,
} from 'firebase/firestore';
import { onSnapshot } from 'firebase/firestore';
import { useFirestore } from '../provider';

export type UseCollectionOptions = {
  deps?: React.DependencyList;
};

export function useCollection<T extends DocumentData>(
  targetRefOrQuery: (db: Firestore) => Query<T>,
  options: UseCollectionOptions = {}
) {
  const db = useFirestore();
  const [data, setData] = React.useState<T[] | null>(null);
  const [error, setError] = React.useState<FirestoreError | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const memoizedTargetRefOrQuery = React.useMemo(
    () => (db ? targetRefOrQuery(db) : null),
    [db, ...(options.deps || [])]
  );

  React.useEffect(() => {
    if (!memoizedTargetRefOrQuery) {
        if (!db) {
            // Firestore is not initialized yet, wait for it.
            return;
        }
        // Query is not ready, for example, waiting on a user ID.
        // Set loading to false and clear data.
        setIsLoading(false);
        setData(null);
        return;
    }

    setIsLoading(true);

    const unsubscribe = onSnapshot(
      memoizedTargetRefOrQuery,
      (snapshot: QuerySnapshot<T>) => {
        const data: T[] = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() } as T)
        );
        setData(data);
        setError(null);
        setIsLoading(false);
      },
      (err: FirestoreError) => {
        console.error(
          `Error fetching collection at ${
            'path' in memoizedTargetRefOrQuery
              ? memoizedTargetRefOrQuery.path
              : 'unknown path'
          }:`,
          err
        );
        setError(err);
        setData(null);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [memoizedTargetRefOrQuery]);

  return { data, error, isLoading };
}
