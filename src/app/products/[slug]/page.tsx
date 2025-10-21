'use client';
import { useState } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCart } from '@/hooks/use-cart';
import { useDoc } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { Product } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function ProductPage({ params }: { params: { slug: string } }) {
  const { data: product, isLoading } = useDoc<Product>(
    (db) => doc(db, 'products', params.slug)
  );
  
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [selectedColor, setSelectedColor] = useState<string | undefined>();

  // Set default selections once product data is loaded
  useState(() => {
    if (product) {
      if (!selectedSize && product.sizes.length > 0) {
        setSelectedSize(product.sizes[0]);
      }
      if (!selectedColor && product.colors.length > 0) {
        setSelectedColor(product.colors[0]);
      }
    }
  });


  if (isLoading) {
    return (
        <div className="bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
                    <Skeleton className="aspect-w-1 aspect-h-1 w-full rounded-lg shadow-lg h-[600px]" />
                    <div className="space-y-6">
                        <Skeleton className="h-10 w-3/4" />
                        <Skeleton className="h-8 w-1/4" />
                        <Separator />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-3/4" />
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-20" />
                            <div className="flex gap-4">
                                <Skeleton className="h-14 w-20 rounded-md" />
                                <Skeleton className="h-14 w-20 rounded-md" />
                                <Skeleton className="h-14 w-20 rounded-md" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <Skeleton className="h-6 w-20" />
                            <div className="flex gap-4">
                                <Skeleton className="h-14 w-14 rounded-md" />
                                <Skeleton className="h-14 w-14 rounded-md" />
                                <Skeleton className="h-14 w-14 rounded-md" />
                                <Skeleton className="h-14 w-14 rounded-md" />
                            </div>
                        </div>
                        <Skeleton className="h-12 w-full" />
                    </div>
                </div>
            </div>
        </div>
    );
  }

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    if (product && selectedSize && selectedColor) {
      addToCart(product, selectedSize, selectedColor);
    }
  };

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="lg:grid lg:grid-cols-2 lg:gap-x-12">
          {/* Image gallery */}
          <div className="mb-8 lg:mb-0">
            <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-lg shadow-lg">
                <Image
                  src={product.images[0].url}
                  alt={product.images[0].alt}
                  width={800}
                  height={1000}
                  data-ai-hint={product.images[0].hint}
                  className="w-full h-full object-cover object-center"
                />
            </div>
          </div>

          {/* Product info */}
          <div>
            <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-3xl tracking-tight text-foreground mt-2">${product.price.toFixed(2)}</p>
            <Separator className="my-6" />
            <p className="text-base text-muted-foreground">{product.description}</p>
            
            <form className="mt-8">
              {/* Colors */}
              <div>
                <h3 className="text-sm font-medium text-foreground">Couleur</h3>
                <RadioGroup value={selectedColor} onValueChange={setSelectedColor} className="mt-4 flex flex-wrap gap-4">
                  {product.colors.map((color) => (
                    <Label key={color} htmlFor={`color-${color}`} className={`relative p-4 flex items-center justify-center rounded-md border cursor-pointer focus:outline-none ${selectedColor === color ? 'ring-2 ring-primary' : ''}`}>
                      <RadioGroupItem value={color} id={`color-${color}`} className="sr-only"/>
                      {color}
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              {/* Sizes */}
              <div className="mt-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-foreground">Taille</h3>
                  <a href="#" className="text-sm font-medium text-primary hover:text-primary/80">
                    Guide des tailles
                  </a>
                </div>

                <RadioGroup value={selectedSize} onValueChange={setSelectedSize} className="mt-4 grid grid-cols-4 gap-4 sm:grid-cols-8 lg:grid-cols-4">
                  {product.sizes.map((size) => (
                     <Label key={size} htmlFor={`size-${size}`} className={`group relative p-4 flex items-center justify-center rounded-md border uppercase text-sm font-medium hover:bg-secondary cursor-pointer focus:outline-none ${selectedSize === size ? 'ring-2 ring-primary' : ''}`}>
                        <RadioGroupItem value={size} id={`size-${size}`} className="sr-only"/>
                        {size}
                    </Label>
                  ))}
                </RadioGroup>
              </div>

              <Button type="button" size="lg" className="mt-10 w-full" onClick={handleAddToCart} disabled={!selectedColor || !selectedSize}>
                Ajouter au panier
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
