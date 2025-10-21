"use client";
import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";
import * as React from "react";
import { getFirebase } from ".";
import { useUser } from "./auth/use-user";
import { Skeleton } from "@/components/ui/skeleton";

type FirebaseContextValue = {
  app: FirebaseApp | null;
  auth: Auth | null;
  db: Firestore | null;
};

const FirebaseContext = React.createContext<FirebaseContextValue>({
  app: null,
  auth: null,
  db: null,
});

export function useFirebase() {
  return React.useContext(FirebaseContext);
}

export function useFirebaseApp() {
  return React.useContext(FirebaseContext).app;
}

export function useFirestore() {
  return React.useContext(FirebaseContext).db;
}

export function useAuth() {
  return React.useContext(FirebaseContext).auth;
}

export function FirebaseProvider({ children }: { children: React.ReactNode }) {
  const { app, auth, db } = getFirebase();
  const { isLoading: isAuthLoading } = useUser();
  const [isAppLoading, setIsAppLoading] = React.useState(true);

  React.useEffect(() => {
    if (!isAuthLoading) {
      setIsAppLoading(false);
    } else {
      // Fallback timeout to prevent getting stuck on loading
      const timer = setTimeout(() => {
        setIsAppLoading(false);
      }, 3000); // 3 seconds
      return () => clearTimeout(timer);
    }
  }, [isAuthLoading]);


  if (isAppLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <div className="space-y-4 max-w-lg w-full p-4">
          <h1 className="text-2xl font-bold text-center">Chargement...</h1>
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
        </div>
      </div>
    );
  }

  return (
    <FirebaseContext.Provider value={{ app, auth, db }}>
      {children}
    </FirebaseContext.Provider>
  );
}
