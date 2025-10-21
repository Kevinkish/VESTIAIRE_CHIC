'use client';
import Link from 'next/link';
import { Search, ShoppingCart, User } from 'lucide-react';
import { Logo } from './logo';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { useCart } from '@/hooks/use-cart';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>

        <nav className="flex items-center gap-6 text-sm">
          {/* Mobile Logo */}
          <div className="md:hidden">
            <Logo />
          </div>
          {/* Desktop Navigation */}
          <Link
            href="/"
            className="hidden md:block text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Boutique
          </Link>
          <Link
            href="/admin/orders"
            className="hidden md:block text-foreground/60 transition-colors hover:text-foreground/80"
          >
            Admin
          </Link>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <ThemeToggle />
          <Button variant="ghost" size="icon" aria-label="Rechercher">
            <Search className="h-5 w-5" />
          </Button>
          <Link href="/login" passHref>
            <Button variant="ghost" size="icon" aria-label="Compte">
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/cart" passHref>
            <Button variant="ghost" size="icon" className="relative" aria-label="Panier d'achats">
              <ShoppingCart className="h-5 w-5" />
              {totalItems > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full p-0 text-xs"
                >
                  {totalItems}
                </Badge>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
