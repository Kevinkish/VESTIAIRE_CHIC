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

export default function SignupPage() {
  return (
     <div className="flex items-center justify-center min-h-screen bg-secondary">
        <Card className="mx-auto max-w-sm w-full">
            <CardHeader className="text-center">
                 <div className="mb-4 flex justify-center">
                    <Logo />
                </div>
                <CardTitle className="text-2xl">S'inscrire</CardTitle>
                <CardDescription>
                    Entrez vos informations pour créer un compte
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="first-name">Nom</Label>
                    <Input id="first-name" placeholder="Max" required />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                    id="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                    />
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="password">Mot de passe</Label>
                    <Input id="password" type="password" />
                </div>
                <Button type="submit" className="w-full">
                    Créer un compte
                </Button>
                </div>
                <div className="mt-4 text-center text-sm">
                Vous avez déjà un compte ?{" "}
                <Link href="/login" className="underline">
                    Se connecter
                </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
