'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useFirestore } from '@/firebase';
import { collection, writeBatch, doc } from 'firebase/firestore';
import { products, categories, orders } from '@/lib/data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, XCircle } from 'lucide-react';

export default function SeedPage() {
  const db = useFirestore();
  const [status, setStatus] = useState<'idle' | 'seeding' | 'success' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSeed = async () => {
    if (!db) {
      setError('L\'instance Firestore n\'est pas disponible.');
      setStatus('error');
      return;
    }
    setStatus('seeding');
    setError(null);

    try {
      const batch = writeBatch(db);

      // Seed categories
      categories.forEach((category) => {
        const docRef = doc(db, 'categories', category.id);
        batch.set(docRef, category);
      });

      // Seed products
      products.forEach((product) => {
        // We use the product slug as the document ID for easier lookup
        const docRef = doc(db, 'products', product.slug);
        batch.set(docRef, product);
      });
      
      // Seed orders
      orders.forEach((order) => {
        const docRef = doc(db, 'orders', order.id);
        batch.set(docRef, order);
      });

      await batch.commit();
      setStatus('success');
    } catch (e: any) {
      console.error(e);
      setError(e.message);
      setStatus('error');
    }
  };

  return (
    <div className="container mx-auto flex min-h-screen items-center justify-center">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Remplir la base de données</CardTitle>
          <CardDescription>
            Cliquez sur ce bouton pour ajouter les données de démonstration (produits, catégories, commandes) à votre base de données Firestore. Cette opération ne doit être effectuée qu'une seule fois.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center gap-4">
            <Button
              onClick={handleSeed}
              disabled={status === 'seeding' || status === 'success'}
              className="w-full"
            >
              {status === 'seeding' && 'Remplissage en cours...'}
              {status === 'idle' && 'Lancer le remplissage'}
              {status === 'success' && 'Données ajoutées avec succès !'}
              {status === 'error' && 'Réessayer'}
            </Button>
            {status === 'success' && (
              <div className="flex items-center text-green-600">
                <CheckCircle className="mr-2 h-5 w-5" />
                <p>La base de données a été remplie avec les données de démonstration.</p>
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center text-destructive">
                <XCircle className="mr-2 h-5 w-5" />
                <div>
                  <p>Une erreur est survenue :</p>
                  <p className="text-sm font-mono">{error}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
