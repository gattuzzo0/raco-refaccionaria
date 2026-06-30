'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useStore } from '@/components/store-provider';
import { formatPrice, BADGE_LABELS } from '@/lib/products';
import { cn } from '@/lib/utils';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const fav = wishlist.includes(product.slug);

  const badgeClass = (b) =>
    b === 'oferta'
      ? 'bg-secondary text-secondary-foreground'
      : b === 'nuevo'
      ? 'bg-primary text-primary-foreground'
      : 'bg-foreground text-background';

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width:768px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 z-20 flex flex-col gap-1.5">
          {product.badges?.map((b) => (
            <Badge key={b} className={cn('border-0 text-[10px] font-semibold uppercase tracking-wide', badgeClass(b))}>
              {BADGE_LABELS[b]}
            </Badge>
          ))}
        </div>
        <button
          type="button"
          onClick={() => toggleWishlist(product.slug)}
          aria-label={fav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={fav}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-card/90 shadow-card backdrop-blur transition hover:bg-card"
        >
          <Heart className={cn('h-4 w-4 transition', fav ? 'fill-secondary text-secondary' : 'text-foreground')} />
        </button>
        <Link href={`/producto/${product.slug}`} className="absolute inset-0 z-10" aria-label={product.name} />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">{product.brand}</p>
        <Link
          href={`/producto/${product.slug}`}
          className="line-clamp-2 font-heading text-sm font-semibold leading-snug text-foreground transition hover:text-primary"
        >
          {product.name}
        </Link>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
          <span className="font-medium text-foreground">{product.rating}</span>
          <span>({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div>
            {product.oldPrice ? (
              <p className="text-xs text-muted-foreground line-through">{formatPrice(product.oldPrice)}</p>
            ) : null}
            <p className="font-heading text-lg font-bold text-primary">{formatPrice(product.price)}</p>
          </div>
          <Button
            size="icon"
            onClick={() => addToCart(product)}
            aria-label={`Agregar ${product.name} al carrito`}
            className="shrink-0 bg-secondary text-secondary-foreground hover:bg-secondary-dark"
          >
            <ShoppingCart className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
