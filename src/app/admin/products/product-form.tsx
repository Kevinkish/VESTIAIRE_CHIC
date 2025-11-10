'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCollection, useFirestore } from '@/firebase';
import { collection, doc, setDoc } from 'firebase/firestore';
import type { Product, Category } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères."),
  description: z.string().min(10, "La description doit contenir au moins 10 caractères."),
  price: z.coerce.number().positive("Le prix doit être un nombre positif."),
  category: z.string().min(1, "Veuillez sélectionner une catégorie."),
  sizes: z.string().min(1, "Veuillez entrer au moins une taille."),
  colors: z.string().min(1, "Veuillez entrer au moins une couleur."),
});

type ProductFormValues = z.infer<typeof formSchema>;

interface ProductFormProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

export function ProductForm({ isOpen, onClose, product }: ProductFormProps) {
  const db = useFirestore();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { data: categories, isLoading: isLoadingCategories } = useCollection<Category>(db => collection(db, 'categories'));

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      description: '',
      price: 0,
      category: '',
      sizes: '',
      colors: '',
    },
  });

  useEffect(() => {
    if (product) {
      form.reset({
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        sizes: product.sizes.join(', '),
        colors: product.colors.join(', '),
      });
    } else {
      form.reset({
        name: '',
        description: '',
        price: 0,
        category: '',
        sizes: '',
        colors: '',
      });
    }
  }, [product, form, isOpen]);

  const onSubmit = async (values: ProductFormValues) => {
    if (!db) return;
    setIsSubmitting(true);

    const isEditing = !!product;
    const productSlug = slugify(values.name);
    // Use slug as ID for easier routing and to prevent duplicates
    const productId = isEditing ? product.id : productSlug;

    try {
      const docRef = doc(db, 'products', productId);
      
      // For now, we reuse the first image if editing, or a placeholder if new
      // A full implementation would have image uploads.
      const images = product?.images ?? [{
          id: 'placeholder',
          url: 'https://picsum.photos/seed/' + Math.random() + '/800/1000',
          alt: 'Placeholder image',
          hint: 'fashion placeholder'
      }];

      const dataToSave: Product = {
        id: productId,
        slug: productSlug,
        name: values.name,
        description: values.description,
        price: values.price,
        category: values.category,
        sizes: values.sizes.split(',').map(s => s.trim()),
        colors: values.colors.split(',').map(c => c.trim()),
        images: images,
      };

      await setDoc(docRef, dataToSave, { merge: true });

      toast({
        title: isEditing ? 'Produit modifié' : 'Produit créé',
        description: `Le produit "${values.name}" a été ${isEditing ? 'mis à jour' : 'enregistré'} avec succès.`,
      });
      
      onClose();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: `Une erreur est survenue: ${error.message}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{product ? 'Modifier le produit' : 'Ajouter un produit'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom du produit</FormLabel>
                    <FormControl>
                      <Input placeholder="T-shirt en coton bio" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prix</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" placeholder="45.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Description détaillée du produit..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Catégorie</FormLabel>
                     <Select onValueChange={field.onChange} defaultValue={field.value} value={field.value}>
                        <FormControl>
                          <SelectTrigger disabled={isLoadingCategories}>
                            <SelectValue placeholder="Sélectionnez une catégorie" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {categories?.map(cat => (
                            <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="colors"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Couleurs</FormLabel>
                    <FormControl>
                      <Input placeholder="Noir, Blanc, Sauge" {...field} />
                    </FormControl>
                    <FormDescription>
                        Séparez les couleurs par des virgules.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="sizes"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Tailles</FormLabel>
                    <FormControl>
                      <Input placeholder="XS, S, M, L, XL" {...field} />
                    </FormControl>
                     <FormDescription>
                        Séparez les tailles par des virgules.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary" disabled={isSubmitting}>
                  Annuler
                </Button>
              </DialogClose>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Enregistrement...' : 'Enregistrer'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
