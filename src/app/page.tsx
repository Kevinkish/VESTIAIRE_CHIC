import { products } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { ProductFilters } from '@/components/product-filters';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="lg:grid lg:grid-cols-4 lg:gap-x-8">
          <aside className="hidden lg:block">
            <h2 className="sr-only">Filters</h2>
            <ProductFilters />
          </aside>

          <main className="lg:col-span-3">
            <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
              <h1 className="text-3xl font-headline font-bold tracking-tight text-foreground sm:text-4xl">
                New Arrivals
              </h1>
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="outline" size="icon">
                      <SlidersHorizontal className="h-5 w-5" />
                      <span className="sr-only">Filters</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent>
                    <ProductFilters />
                  </SheetContent>
                </Sheet>
              </div>
            </div>

            <section aria-labelledby="products-heading" className="w-full">
              <h2 id="products-heading" className="sr-only">
                Products
              </h2>
              <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 gap-x-6 lg:grid-cols-3 xl:gap-x-8">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
