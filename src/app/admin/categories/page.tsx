'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { useCollection } from '@/firebase';
import { collection, query, getDocs, where } from 'firebase/firestore';
import type { Category, Product } from '@/lib/types';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminCategoriesPage() {
  const { data: categories, isLoading: isLoadingCategories } = useCollection<Category>(
    (db) => collection(db, 'categories')
  );

  const { data: products, isLoading: isLoadingProducts } = useCollection<Product>(
    (db) => collection(db, 'products')
  );

  const getProductCount = (categoryName: string) => {
    if (!products) return 0;
    return products.filter((p) => p.category === categoryName).length;
  };
  
  const isLoading = isLoadingCategories || isLoadingProducts;

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-14">
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <div className="flex items-center">
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" className="h-8 gap-1">
                <PlusCircle className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                  Ajouter une catégorie
                </span>
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Catégories</CardTitle>
              <CardDescription>
                Gérez les catégories de vos produits.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nom</TableHead>
                    <TableHead>Nombre de produits</TableHead>
                    <TableHead>
                      <span className="sr-only">Actions</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading && (
                    Array.from({length: 5}).map((_, index) => (
                      <TableRow key={index}>
                        <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                        <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                        <TableCell></TableCell>
                      </TableRow>
                    ))
                  )}
                  {categories?.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">
                        {category.name}
                      </TableCell>
                      <TableCell>
                        {isLoadingProducts ? <Skeleton className="h-4 w-8" /> : getProductCount(category.name)}
                      </TableCell>
                      <TableCell>
                        {/* Action buttons would go here */}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
