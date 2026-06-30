'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash2, ShoppingCart, Truck, CheckCircle2 } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { useStore, FREE_SHIPPING } from '@/components/store-provider';
import { formatPrice } from '@/lib/products';

export default function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, updateQty, removeFromCart, subtotal, count } = useStore();

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-4">
          <SheetTitle className="flex items-center gap-2 font-heading">
            <ShoppingCart className="h-5 w-5 text-primary" /> Tu carrito
            <span className="text-muted-foreground">({count})</span>
          </SheetTitle>
        </SheetHeader>

        {/* Free shipping progress */}
        <div className="border-b border-border bg-muted/50 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm">
            {remaining > 0 ? (
              <><Truck className="h-4 w-4 text-secondary" /><span>Te faltan <strong className="text-primary">{formatPrice(remaining)}</strong> para envío gratis</span></>
            ) : (
              <><CheckCircle2 className="h-4 w-4 text-secondary" /><span className="font-medium text-primary">¡Tienes envío gratis!</span></>
            )}
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-border">
            <div className="h-full rounded-full bg-secondary transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4">
          {cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted"><ShoppingCart className="h-7 w-7 text-muted-foreground" /></div>
              <div>
                <p className="font-heading font-semibold">Tu carrito está vacío</p>
                <p className="text-sm text-muted-foreground">Agrega productos para comenzar</p>
              </div>
              <Button onClick={() => setCartOpen(false)} className="bg-primary text-primary-foreground hover:bg-primary-dark">Seguir comprando</Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {cartItems.map(({ product, qty }) => (
                <li key={product.slug} className="flex gap-3">
                  <Link href={`/producto/${product.slug}`} onClick={() => setCartOpen(false)} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                    <Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/producto/${product.slug}`} onClick={() => setCartOpen(false)} className="line-clamp-2 text-sm font-medium leading-snug hover:text-primary">{product.name}</Link>
                      <button onClick={() => removeFromCart(product.slug)} aria-label="Eliminar del carrito" className="text-muted-foreground transition hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <p className="text-xs text-muted-foreground">{product.brand}</p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center rounded-md border border-border">
                        <button onClick={() => updateQty(product.slug, qty - 1)} aria-label="Disminuir cantidad" className="flex h-8 w-8 items-center justify-center hover:bg-accent"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center text-sm font-medium">{qty}</span>
                        <button onClick={() => updateQty(product.slug, qty + 1)} aria-label="Aumentar cantidad" className="flex h-8 w-8 items-center justify-center hover:bg-accent"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <span className="font-heading text-sm font-bold text-primary">{formatPrice(product.price * qty)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <SheetFooter className="border-t border-border bg-card p-4">
            <div className="w-full">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Subtotal</span>
                <span className="font-heading text-xl font-bold text-primary">{formatPrice(subtotal)}</span>
              </div>
              <Button asChild className="w-full bg-secondary text-secondary-foreground hover:bg-secondary-dark" size="lg">
                <Link href="/checkout" onClick={() => setCartOpen(false)}>Finalizar compra</Link>
              </Button>
              <Button variant="ghost" className="mt-2 w-full" onClick={() => setCartOpen(false)}>Seguir comprando</Button>
            </div>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
