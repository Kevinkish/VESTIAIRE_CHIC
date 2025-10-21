'use client';
import { getFirebase } from '.';
import { FirebaseProvider } from './provider';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  // Ensure Firebase is initialized on the client
  getFirebase();

  return <FirebaseProvider>{children}</FirebaseProvider>;
}
