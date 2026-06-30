'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart, Star, Minus, Plus, Truck, ShieldCheck, RotateCcw, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import ProductCard from '@/components/product-card';
import { useStore } from '@/components/store-provider';
import { formatPrice, categoryLabel, BADGE_LABELS } from '@/lib/products';
import { cn } from '@/lib/utils';

export default function ProductDetailClient({ product, related }) {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [qty, setQty] = useState(1);
  const fav = wishlist.includes(product.slug);
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <div className="container py-8">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground" aria-label="Migas de pan">
        <Link href="/" className="hover:text-primary">Inicio</Link><span>/</span>
        <Link href="/tienda" className="hover:text-primary">Tienda</Link><span>/</span>
        <Link href={`/tienda?categoria=${product.category}`} className="hover:text-primary">{categoryLabel(product.category)}</Link><span>/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Image */}
        <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
          <Image src={product.image} alt={product.name} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute left-4 top-4 flex flex-col gap-1.5">
            {product.badges?.map((b) => (
              <Badge key={b} className={cn('border-0 text-[11px] font-semibold uppercase', b === 'oferta' ? 'bg-secondary text-secondary-foreground' : b === 'nuevo' ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background')}>{BADGE_LABELS[b]}</Badge>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">{product.brand}</p>
          <h1 className="mt-1 font-heading text-3xl font-bold leading-tight">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="flex items-center gap-0.5">{[0, 1, 2, 3, 4].map((i) => (<Star key={i} className={cn('h-4 w-4', i < Math.round(product.rating) ? 'fill-secondary text-secondary' : 'text-border')} />))}</span>
            <span className="font-medium">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviews} reseñas)</span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="font-heading text-4xl font-extrabold text-primary">{formatPrice(product.price)}</span>
            {product.oldPrice ? (<span className="mb-1 text-lg text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>) : null}
            {discount ? (<Badge className="mb-1.5 border-0 bg-secondary text-secondary-foreground">-{discount}%</Badge>) : null}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Precio con IVA incluido</p>

          <p className="mt-5 text-foreground/80">{product.shortDescription}</p>

          <div className="mt-4 flex items-center gap-2 text-sm">
            {product.inStock ? (<span className="flex items-center gap-1.5 font-medium text-primary"><Check className="h-4 w-4" /> En stock ({product.stock} disponibles)</span>) : (<span className="text-destructive">Agotado</span>)}
          </div>

          {/* Qty + actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-md border border-border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Disminuir cantidad" className="flex h-11 w-11 items-center justify-center hover:bg-accent"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="Aumentar cantidad" className="flex h-11 w-11 items-center justify-center hover:bg-accent"><Plus className="h-4 w-4" /></button>
            </div>
            <Button size="lg" onClick={() => addToCart(product, qty)} className="flex-1 bg-secondary text-secondary-foreground hover:bg-secondary-dark sm:flex-none"><ShoppingCart className="mr-2 h-5 w-5" /> Agregar al carrito</Button>
            <Button size="lg" variant="outline" onClick={() => toggleWishlist(product.slug)} aria-pressed={fav} aria-label="Agregar a favoritos" className="px-4"><Heart className={cn('h-5 w-5', fav ? 'fill-secondary text-secondary' : '')} /></Button>
          </div>

          {/* trust row */}
          <div className="mt-6 grid grid-cols-3 gap-3 rounded-lg border border-border bg-muted/40 p-4 text-center text-xs">
            <div className="flex flex-col items-center gap-1"><Truck className="h-5 w-5 text-primary" /><span>Envío rápido</span></div>
            <div className="flex flex-col items-center gap-1"><ShieldCheck className="h-5 w-5 text-primary" /><span>Garantía</span></div>
            <div className="flex flex-col items-center gap-1"><RotateCcw className="h-5 w-5 text-primary" /><span>30 días devolución</span></div>
          </div>

          {/* Accordion */}
          <Accordion type="single" collapsible defaultValue="desc" className="mt-6">
            <AccordionItem value="desc"><AccordionTrigger className="font-heading">Descripción</AccordionTrigger><AccordionContent className="text-foreground/80">{product.description}</AccordionContent></AccordionItem>
            <AccordionItem value="specs"><AccordionTrigger className="font-heading">Especificaciones</AccordionTrigger>
              <AccordionContent>
                <dl className="divide-y divide-border">
                  {product.specs.map((s) => (<div key={s.label} className="flex justify-between py-2 text-sm"><dt className="text-muted-foreground">{s.label}</dt><dd className="font-medium">{s.value}</dd></div>))}
                </dl>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="envios"><AccordionTrigger className="font-heading">Envíos y devoluciones</AccordionTrigger><AccordionContent className="text-foreground/80">Envío gratis en compras mayores a $1,500. Entregas de 2 a 5 días hábiles. Aceptamos devoluciones dentro de los primeros 30 días en productos sin uso y con empaque original.</AccordionContent></AccordionItem>
          </Accordion>
        </div>
      </div>

      {/* Related */}
      {related?.length ? (
        <section className="mt-16">
          <h2 className="mb-6 font-heading text-2xl font-bold">Productos relacionados</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (<ProductCard key={p.slug} product={p} />))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
