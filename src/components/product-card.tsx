import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`} className="group">
      <Card className="w-full overflow-hidden transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1">
        <CardContent className="p-0">
          <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden xl:aspect-w-7 xl:aspect-h-8">
            <Image
              src={product.images[0].url}
              alt={product.images[0].alt}
              width={800}
              height={1000}
              data-ai-hint={product.images[0].hint}
              className="w-full h-full object-cover object-center group-hover:opacity-75 transition-opacity"
            />
          </div>
          <div className="p-4">
            <h3 className="mt-1 text-lg font-medium text-foreground">{product.name}</h3>
            <p className="mt-1 text-md font-semibold text-foreground">${product.price.toFixed(2)}</p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
