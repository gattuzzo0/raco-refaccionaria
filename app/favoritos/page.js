'use client';

import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product-card';
import { useStore } from '@/components/store-provider';
import { getProduct } from '@/lib/products';

export default function FavoritosPage() {
  const { wishlist, hydrated } = useStore();
  const items = wishlist.map((s) => getProduct(s)).filter(Boolean);

  return (
    <div className="container py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-secondary">Tu lista</p>
        <h1 className="font-heading text-3xl font-bold">Favoritos</h1>
      </div>

      {!hydrated ? null : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border bg-card py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted"><Heart className="h-7 w-7 text-muted-foreground" /></div>
          <div>
            <p className="font-heading text-lg font-semibold">Aún no tienes favoritos</p>
            <p className="text-sm text-muted-foreground">Guarda los productos que te interesan para encontrarlos fácilmente.</p>
          </div>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary-dark"><Link href="/tienda">Explorar tienda <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {items.map((p) => (<ProductCard key={p.slug} product={p} />))}
        </div>
      )}
    </div>
  );
}
