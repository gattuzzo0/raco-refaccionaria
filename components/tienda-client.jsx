'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { SlidersHorizontal, X, Search, PackageSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import ProductCard from '@/components/product-card';
import { PRODUCTS, CATEGORIES, MOTO_TYPES, getBrands, getPriceRange, categoryLabel, formatPrice } from '@/lib/products';

const HERO_BIKE_SRC = '/assets/hero_bike.jpg';

const RANGE = getPriceRange();
const BRANDS = getBrands();

export default function TiendaClient({ categoria = '', tipo = '', q = '' }) {
  const [cats, setCats] = useState(categoria ? [categoria] : []);
  const [type, setType] = useState(tipo || '');
  const [brands, setBrands] = useState([]);
  const [priceMax, setPriceMax] = useState(RANGE.max);
  const [query, setQuery] = useState(q || '');
  const [sort, setSort] = useState('relevancia');

  const toggle = (arr, set, val) => set(arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]);

  const clearAll = () => {
    setCats([]); setType(''); setBrands([]); setPriceMax(RANGE.max); setQuery('');
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false;
      if (type && p.motoType !== type) return false;
      if (brands.length && !brands.includes(p.brand)) return false;
      if (p.price > priceMax) return false;
      if (query) {
        const t = `${p.name} ${p.brand} ${categoryLabel(p.category)} ${p.shortDescription}`.toLowerCase();
        if (!t.includes(query.toLowerCase())) return false;
      }
      return true;
    });
    if (sort === 'precio-asc') list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === 'precio-desc') list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === 'calificacion') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [cats, type, brands, priceMax, query, sort]);

  const activeCount = cats.length + brands.length + (type ? 1 : 0) + (priceMax < RANGE.max ? 1 : 0) + (query ? 1 : 0);

  const Filters = () => (
    <div className="flex flex-col gap-7">
      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide">Categorías</h3>
        <div className="flex flex-col gap-2.5">
          {CATEGORIES.map((c) => (
            <label key={c.slug} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <Checkbox checked={cats.includes(c.slug)} onCheckedChange={() => toggle(cats, setCats, c.slug)} />
              <span>{c.label}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide">Tipo de moto</h3>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setType('')} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${type === '' ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary'}`}>Todas</button>
          {MOTO_TYPES.map((m) => (
            <button key={m.value} onClick={() => setType(m.value)} className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${type === m.value ? 'border-primary bg-primary text-primary-foreground' : 'border-border hover:border-primary'}`}>{m.label}</button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide">Precio máximo</h3>
        <Slider value={[priceMax]} min={RANGE.min} max={RANGE.max} step={100} onValueChange={([v]) => setPriceMax(v)} />
        <div className="mt-2 flex justify-between text-xs text-muted-foreground"><span>{formatPrice(RANGE.min)}</span><span className="font-semibold text-primary">{formatPrice(priceMax)}</span></div>
      </div>
      <div>
        <h3 className="mb-3 font-heading text-sm font-semibold uppercase tracking-wide">Marca</h3>
        <div className="flex max-h-56 flex-col gap-2.5 overflow-y-auto pr-1">
          {BRANDS.map((b) => (
            <label key={b} className="flex cursor-pointer items-center gap-2.5 text-sm">
              <Checkbox checked={brands.includes(b)} onCheckedChange={() => toggle(brands, setBrands, b)} />
              <span>{b}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div>
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary via-primary to-primary-dark">
        <div className="pointer-events-none absolute inset-0 gear-pattern opacity-[0.06]" />
        <div className="relative h-52 sm:h-64 md:h-72">
          <Image src={HERO_BIKE_SRC} alt="Motociclista en carretera" fill priority sizes="100vw" className="object-cover object-[72%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent" />
        </div>
        <div className="container relative z-10 -mt-16 pb-6 sm:-mt-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-secondary">Catálogo</p>
          <h1 className="font-heading text-3xl font-bold text-primary-foreground sm:text-4xl">
            {cats.length === 1 ? categoryLabel(cats[0]) : 'Todos los productos'}
          </h1>
        </div>
      </section>

      <div className="container py-8">
      {/* search + sort bar */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar en resultados..." className="h-10 pl-10" aria-label="Buscar productos" />
        </div>
        <div className="flex items-center gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden"><SlidersHorizontal className="mr-2 h-4 w-4" /> Filtros{activeCount ? ` (${activeCount})` : ''}</Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetHeader className="mb-4"><SheetTitle>Filtros</SheetTitle></SheetHeader>
              <Filters />
              <Button onClick={clearAll} variant="ghost" className="mt-6 w-full">Limpiar filtros</Button>
            </SheetContent>
          </Sheet>
          <Select value={sort} onValueChange={setSort}>
            <SelectTrigger className="w-[190px]"><SelectValue placeholder="Ordenar" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="relevancia">Relevancia</SelectItem>
              <SelectItem value="precio-asc">Precio: menor a mayor</SelectItem>
              <SelectItem value="precio-desc">Precio: mayor a menor</SelectItem>
              <SelectItem value="calificacion">Mejor calificados</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          <div className="sticky top-28 rounded-lg border border-border bg-card p-5">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-heading font-semibold">Filtros</span>
              {activeCount ? <button onClick={clearAll} className="text-xs font-medium text-secondary hover:underline">Limpiar</button> : null}
            </div>
            <Filters />
          </div>
        </aside>

        {/* results */}
        <div className="flex-1">
          <p className="mb-4 text-sm text-muted-foreground"><span className="font-semibold text-foreground">{filtered.length}</span> producto{filtered.length === 1 ? '' : 's'}</p>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-4 rounded-lg border border-dashed border-border bg-card py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted"><PackageSearch className="h-7 w-7 text-muted-foreground" /></div>
              <div><p className="font-heading text-lg font-semibold">Sin resultados</p><p className="text-sm text-muted-foreground">Prueba ajustando los filtros o la búsqueda.</p></div>
              <Button onClick={clearAll} className="bg-primary text-primary-foreground hover:bg-primary-dark"><X className="mr-1 h-4 w-4" /> Limpiar filtros</Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {filtered.map((p) => (<ProductCard key={p.slug} product={p} />))}
            </div>
          )}
        </div>
      </div>
      </div>
    </div>
  );
}
