'use client';
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/logo"
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useAuth, useFirestore, useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import type { UserProfile } from "@/lib/types";

export default function SignupAdminPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const auth = useAuth();
  const db = useFirestore();
  const { user: currentUser, isLoading: isUserLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  
  // A simple secret key to protect the admin signup page.
  // In a real production app, this should be a more robust mechanism.
  const ADMIN_SECRET_KEY = process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY || "SUPER_SECRET_KEY";

  // Redirect if an admin already exists and is logged in
  if (!isUserLoading && currentUser?.profile?.role === 'admin') {
      router.replace('/admin');
  }

  const handleSignup = async () => {
    if (!auth || !db) return;

    if (secretKey !== ADMIN_SECRET_KEY) {
        toast({
            variant: "destructive",
            title: "Clé secrète invalide",
            description: "La clé secrète pour créer un compte admin est incorrecte.",
        });
        return;
    }

    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      const userProfile: UserProfile = {
        uid: user.uid,
        name: name,
        email: user.email!,
        role: "admin",
        createdAt: serverTimestamp() as any, // Let Firestore handle the timestamp
      };

      await setDoc(doc(db, "users", user.uid), userProfile);

      toast({
        title: "Compte Admin créé !",
        description: "Vous allez être redirigé vers le tableau de bord.",
      });

      router.push('/admin');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erreur d'inscription",
        description: error.message,
      });
      setIsLoading(false);
    }
  };

  return (
     <div className="flex items-center justify-center min-h-screen bg-secondary">
        <Card className="mx-auto max-w-sm w-full">
            <CardHeader className="text-center">
                 <div className="mb-4 flex justify-center">
                    <Logo />
                </div>
                <CardTitle className="text-2xl">Créer un compte Administrateur</CardTitle>
                <CardDescription>
                    Cette page est réservée à la création du premier compte administrateur.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                  <div className="grid gap-2">
                      <Label htmlFor="first-name">Nom</Label>
                      <Input id="first-name" placeholder="Admin" required value={name} onChange={e => setName(e.target.value)} disabled={isLoading} />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                      id="email"
                      type="email"
                      placeholder="admin@example.com"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      disabled={isLoading}
                      />
                  </div>
                  <div className="grid gap-2">
                      <Label htmlFor="password">Mot de passe</Label>
                      <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} disabled={isLoading}/>
                  </div>
                   <div className="grid gap-2">
                      <Label htmlFor="secret-key">Clé secrète</Label>
                      <Input id="secret-key" type="password" value={secretKey} onChange={e => setSecretKey(e.target.value)} disabled={isLoading}/>
                  </div>
                  <Button type="submit" className="w-full" onClick={handleSignup} disabled={isLoading}>
                      {isLoading ? 'Création en cours...' : 'Créer le compte Admin'}
                  </Button>
                </div>
                <div className="mt-4 text-center text-sm">
                  Retour à la {" "}
                  <Link href="/login" className="underline">
                      page de connexion
                  </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
