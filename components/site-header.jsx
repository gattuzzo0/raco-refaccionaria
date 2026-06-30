'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, Search, Heart, ShoppingCart, User, Truck, Phone, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useStore } from '@/components/store-provider';
import { CATEGORIES } from '@/lib/products';
import { cn } from '@/lib/utils';
import Logo from '@/components/logo';
import WhatsAppButton from '@/components/whatsapp-button';
import { RACO_WHATSAPP_DISPLAY } from '@/lib/whatsapp';

function CountBadge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-secondary px-1 text-[11px] font-bold text-secondary-foreground">
      {count > 99 ? '99+' : count}
    </span>
  );
}

export default function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { count, wishlistCount, setCartOpen, hydrated } = useStore();
  const [q, setQ] = useState('');

  const onSearch = (e) => {
    e.preventDefault();
    const term = q.trim();
    router.push(term ? `/tienda?q=${encodeURIComponent(term)}` : '/tienda');
  };

  const navItems = [{ slug: '', label: 'TIENDA', href: '/tienda' }, ...CATEGORIES.map((c) => ({ ...c, href: `/tienda?categoria=${c.slug}` }))];

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="hidden bg-primary-dark text-primary-foreground md:block">
        <div className="container flex h-9 items-center justify-between text-xs">
          <span className="flex items-center gap-2"><Truck className="h-3.5 w-3.5 text-secondary" /> Envío gratis en compras mayores a $1,500</span>
          <span className="flex items-center gap-4">
            <WhatsAppButton className="flex items-center gap-1.5 transition hover:text-secondary">
              <Phone className="h-3.5 w-3.5 text-secondary" /> {RACO_WHATSAPP_DISPLAY}
            </WhatsAppButton>
            <span className="text-primary-foreground/60">|</span>
            <span>Garantía en todas las refacciones</span>
          </span>
        </div>
      </div>

      {/* Main bar */}
      <div className="border-b border-border bg-card">
        <div className="container flex h-16 items-center gap-4">
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menú">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 p-0">
              <SheetHeader className="border-b border-border p-4">
                <SheetTitle><Logo /></SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col p-2">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link href={item.href} className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium hover:bg-accent hover:text-primary">
                      {item.label}
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </Link>
                  </SheetClose>
                ))}
                <SheetClose asChild>
                  <Link href="/favoritos" className="flex items-center justify-between rounded-md px-3 py-3 text-sm font-medium hover:bg-accent hover:text-primary">Favoritos<Heart className="h-4 w-4 text-muted-foreground" /></Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>

          <Logo />

          {/* Search */}
          <form onSubmit={onSearch} className="relative hidden flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Busca refacciones, llantas, frenos, aceites..."
              aria-label="Buscar productos"
              className="h-10 w-full rounded-md border-border bg-background pl-10 pr-4"
            />
          </form>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="hidden sm:inline-flex" aria-label="Mi cuenta" onClick={() => toast('Inicio de sesión próximamente')}>
              <User className="h-5 w-5" />
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Favoritos">
              <Link href="/favoritos" className="relative">
                <Heart className="h-5 w-5" />
                {hydrated ? <CountBadge count={wishlistCount} /> : null}
              </Link>
            </Button>
            <Button variant="ghost" size="icon" aria-label="Abrir carrito" className="relative" onClick={() => setCartOpen(true)}>
              <ShoppingCart className="h-5 w-5" />
              {hydrated ? <CountBadge count={count} /> : null}
            </Button>
          </div>
        </div>

        {/* Mobile search */}
        <div className="container pb-3 md:hidden">
          <form onSubmit={onSearch} className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar productos..." aria-label="Buscar productos" className="h-10 w-full pl-10" />
          </form>
        </div>
      </div>

      {/* Category nav row */}
      <nav className="hidden border-b border-border bg-card lg:block" aria-label="Categorías">
        <div className="container flex items-center gap-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const active = item.href === '/tienda' ? pathname === '/tienda' : false;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'relative whitespace-nowrap px-3 py-3 text-sm font-medium transition hover:text-primary',
                  item.slug === '' ? 'font-semibold text-primary' : 'text-foreground',
                  active && 'text-primary'
                )}
              >
                {item.label}
                {item.slug === '' && <span className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary" />}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
