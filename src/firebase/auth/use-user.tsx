'use client';
import * as React from 'react';
import type { User } from 'firebase/auth';
import { onAuthStateChanged } from 'firebase/auth';
import { useAuth, useFirestore } from '../provider';
import { doc, onSnapshot } from 'firebase/firestore';
import type { UserProfile } from '@/lib/types';

// Extend the Firebase User to include the profile data
export type UserWithProfile = User & {
  profile: UserProfile | null;
};

export function useUser() {
  const auth = useAuth();
  const db = useFirestore();
  const [user, setUser] = React.useState<UserWithProfile | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    if (!auth || !db) {
      // Services might not be available yet.
      return;
    }
    
    const unsubscribeAuth = onAuthStateChanged(auth, (authUser) => {
      if (authUser) {
        // User is logged in, now fetch their profile
        const profileDocRef = doc(db, 'users', authUser.uid);
        const unsubscribeProfile = onSnapshot(profileDocRef, (docSnap) => {
          const profileData = docSnap.exists() ? docSnap.data() as UserProfile : null;
          setUser({ ...authUser, profile: profileData });
          setIsLoading(false);
        }, (error) => {
            console.error("Error fetching user profile:", error);
            setUser({ ...authUser, profile: null });
            setIsLoading(false);
        });

        // Return the profile listener's unsubscribe function
        return () => unsubscribeProfile();

      } else {
        // User is not logged in
        setUser(null);
        setIsLoading(false);
      }
    }, (error) => {
        console.error('Auth state error:', error);
        setIsLoading(false);
    });

    return () => unsubscribeAuth();
  }, [auth, db]);

  return { user, isLoading };
}
