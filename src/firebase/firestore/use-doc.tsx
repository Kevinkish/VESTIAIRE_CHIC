'use client';
import * as React from 'react';
import type {
  Firestore,
  DocumentReference,
  DocumentData,
  FirestoreError,
  DocumentSnapshot,
} from 'firebase/firestore';
import { onSnapshot } from 'firebase/firestore';
import { useFirestore } from '../provider';

export type UseDocOptions = {
  deps?: React.DependencyList;
};

export function useDoc<T extends DocumentData>(
  targetRef: (db: Firestore) => DocumentReference<T>,
  options: UseDocOptions = {}
) {
  const db = useFirestore();
  const [data, setData] = React.useState<T | null>(null);
  const [error, setError] = React.useState<FirestoreError | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  const memoizedDocRef = React.useMemo(
    () => (db ? targetRef(db) : null),
    [db, ...(options.deps || [])]
  );

  React.useEffect(() => {
    if (!memoizedDocRef) {
        if (!db) return; // Firestore not ready
        setIsLoading(false);
        setData(null);
        return;
    }

    setIsLoading(true);

    const unsubscribe = onSnapshot(
      memoizedDocRef,
      (snapshot: DocumentSnapshot<T>) => {
        if (snapshot.exists()) {
          setData({ id: snapshot.id, ...snapshot.data() } as T);
        } else {
          setData(null); // Document does not exist
        }
        setError(null);
        setIsLoading(false);
      },
      (err: FirestoreError) => {
        console.error(
          `Error fetching document at ${memoizedDocRef.path}:`,
          err
        );
        setError(err);
        setData(null);
        setIsLoading(false);
      }
    );

    return () => unsubscribe();
  }, [memoizedDocRef]);

  return { data, error, isLoading };
}
