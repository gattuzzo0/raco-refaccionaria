import Link from 'next/link';
import Image from 'next/image';
import { Truck, ShieldCheck, CreditCard, Headphones, ArrowRight, Zap, Fuel, Star, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/product-card';
import ZoomImage from '@/components/zoom-image';
import NewsletterForm from '@/components/newsletter-form';
import { PRODUCTS, CATEGORIES, categoryLabel } from '@/lib/products';

const HERO_BIKE_SRC = '/assets/hero_bike.jpg';
const HERO_VIDEO_SRC = '/assets/hero_1.mp4';

const ELEC = 'https://images.pexels.com/photos/13278665/pexels-photo-13278665.jpeg?auto=compress&cs=tinysrgb&w=1600';
const GAS = 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=1600&q=80';
const PROMO = 'https://images.unsplash.com/photo-1525099418218-6765735b4c56?auto=format&fit=crop&w=1600&q=80';

const BRANDS = ['BOSCH', 'SKF', 'VALEO', 'NGK', 'MANN', 'DENSO', 'GATES', 'MONROE', 'TRW', 'ACDelco'];

function catImage(slug) {
  return PRODUCTS.find((p) => p.category === slug)?.image;
}

export default function HomePage() {
  const popular = [
    ...PRODUCTS.filter((p) => p.badges?.includes('mas-vendido')),
    ...PRODUCTS.filter((p) => !p.badges?.includes('mas-vendido')),
  ].slice(0, 8);

  const benefits = [
    { icon: Truck, title: 'Envío gratis', desc: 'En compras mayores a $1,500' },
    { icon: ShieldCheck, title: 'Garantía real', desc: 'En todas las refacciones' },
    { icon: CreditCard, title: 'Pago seguro', desc: 'Hasta 12 meses sin intereses' },
    { icon: Headphones, title: 'Asesoría experta', desc: 'Soporte técnico especializado' },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_BIKE_SRC}
            className="absolute inset-0 h-full w-full scale-[1.25] object-cover object-[72%_center]"
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/50" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-primary/30" />
        <div className="pointer-events-none absolute inset-0 gear-pattern opacity-[0.06]" />
        <div className="container relative z-10 grid items-center gap-8 py-14 lg:min-h-[80vh] lg:grid-cols-2 lg:gap-4 lg:py-0">
          <div className="text-primary-foreground">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground ring-1 ring-primary-foreground/20">
              <span className="h-2 w-2 rounded-full bg-secondary" /> Refacciones premium para tu moto
            </span>
            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Equipa tu moto<br />como un <span className="text-secondary">profesional</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-primary-foreground/80 sm:text-lg">
              Frenos, llantas, aceites, refacciones eléctricas y de gasolina de las mejores marcas. Calidad OEM con envío a todo el país.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary-dark">
                <Link href="/tienda">Comprar ahora <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                <Link href="/#productos-populares">Lo más vendido</Link>
              </Button>
            </div>
            <div className="mt-10 flex gap-8 border-t border-primary-foreground/15 pt-6">
              <div><p className="font-heading text-2xl font-bold">+5,000</p><p className="text-xs text-primary-foreground/70">Refacciones</p></div>
              <div><p className="font-heading text-2xl font-bold">+50</p><p className="text-xs text-primary-foreground/70">Marcas líderes</p></div>
              <div><p className="font-heading text-2xl font-bold">4.8★</p><p className="text-xs text-primary-foreground/70">Calificación</p></div>
            </div>
          </div>
          <div className="relative h-64 overflow-hidden rounded-lg sm:h-80 lg:h-[80vh] lg:rounded-none">
            <Image src={HERO_BIKE_SRC} alt="Motociclista en carretera" fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover object-[72%_center]" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent lg:hidden" />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border bg-card">
        <div className="container grid grid-cols-2 gap-4 py-6 lg:grid-cols-4">
          {benefits.map((b) => (
            <div key={b.title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-accent text-primary"><b.icon className="h-5 w-5" /></span>
              <div><p className="font-heading text-sm font-semibold">{b.title}</p><p className="text-xs text-muted-foreground">{b.desc}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured categories */}
      <section className="container py-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-secondary">Explora</p>
            <h2 className="font-heading text-3xl font-bold">Categorías destacadas</h2>
          </div>
          <Button asChild variant="ghost" className="hidden text-primary sm:inline-flex"><Link href="/tienda">Ver todo <ChevronRight className="ml-1 h-4 w-4" /></Link></Button>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} href={`/tienda?categoria=${c.slug}`} className="group relative overflow-hidden rounded-lg border border-border bg-card shadow-card transition hover:-translate-y-1 hover:shadow-soft">
              <div className="relative aspect-square bg-muted">
                <Image src={catImage(c.slug)} alt={c.label} fill sizes="(max-width:768px) 50vw, 16vw" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-primary-dark/10 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-3 text-center font-heading text-sm font-semibold text-primary-foreground">{c.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Popular products */}
      <section id="productos-populares" className="bg-muted/40 scroll-mt-28">
        <div className="container py-14">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-secondary">Lo más vendido</p>
              <h2 className="font-heading text-3xl font-bold">Productos populares</h2>
            </div>
            <Button asChild variant="ghost" className="hidden text-primary sm:inline-flex"><Link href="/tienda">Ver catálogo <ChevronRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {popular.map((p) => (<ProductCard key={p.slug} product={p} />))}
          </div>
        </div>
      </section>

      {/* Split sections */}
      <section className="grid md:grid-cols-2">
        <ZoomImage src={ELEC} alt="Moto eléctrica" className="h-[420px]" overlayClassName="bg-gradient-to-t from-primary-dark/90 via-primary/40 to-primary/10">
          <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 text-primary-foreground">
            <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><Zap className="h-5 w-5" /></span>
            <h3 className="font-heading text-3xl font-bold">Para motos eléctricas</h3>
            <p className="mt-2 max-w-sm text-primary-foreground/80">Baterías, controladores y componentes para la nueva generación de movilidad.</p>
            <Button asChild className="mt-5 w-fit bg-primary-foreground text-primary hover:bg-primary-foreground/90"><Link href="/tienda?tipo=electrica">Explorar eléctricas</Link></Button>
          </div>
        </ZoomImage>
        <ZoomImage src={GAS} alt="Moto de gasolina" className="h-[420px]" overlayClassName="bg-gradient-to-t from-primary-dark/90 via-primary/40 to-primary/10">
          <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 text-primary-foreground">
            <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><Fuel className="h-5 w-5" /></span>
            <h3 className="font-heading text-3xl font-bold">Para motos de gasolina</h3>
            <p className="mt-2 max-w-sm text-primary-foreground/80">Filtros, bujías, frenos y todo lo que tu motor de combustión necesita.</p>
            <Button asChild className="mt-5 w-fit bg-primary-foreground text-primary hover:bg-primary-foreground/90"><Link href="/tienda?tipo=gasolina">Explorar gasolina</Link></Button>
          </div>
        </ZoomImage>
      </section>

      {/* Promo banner */}
      <section className="container py-14">
        <ZoomImage src={PROMO} alt="Equipa tu moto como profesional" className="h-80 rounded-2xl" overlayClassName="bg-gradient-to-r from-primary via-primary/85 to-primary/30">
          <div className="pointer-events-none absolute -right-10 top-0 z-10 h-full w-1/2 bg-secondary/90 [clip-path:polygon(30%_0,100%_0,100%_100%,0%_100%)] opacity-90" />
          <div className="absolute inset-0 z-20 flex flex-col justify-center p-8 text-primary-foreground sm:p-14">
            <p className="text-sm font-semibold uppercase tracking-wider text-secondary">Promoción del mes</p>
            <h3 className="mt-2 max-w-lg font-heading text-3xl font-extrabold sm:text-4xl">Equipa tu moto como profesional</h3>
            <p className="mt-3 max-w-md text-primary-foreground/85">Hasta 25% de descuento en frenos, llantas y kits de mantenimiento seleccionados.</p>
            <Button asChild size="lg" className="mt-6 w-fit bg-secondary text-secondary-foreground hover:bg-secondary-dark"><Link href="/tienda">Aprovechar oferta <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
          </div>
        </ZoomImage>
      </section>

      {/* Brands */}
      <section className="border-y border-border bg-card">
        <div className="container overflow-hidden py-8">
          <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">Trabajamos con las mejores marcas</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {BRANDS.map((b) => (<span key={b} className="font-heading text-xl font-bold tracking-tight text-muted-foreground/60 transition hover:text-foreground">{b}</span>))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative overflow-hidden bg-primary">
        <div className="pointer-events-none absolute inset-0 gear-pattern opacity-[0.06]" />
        <div className="container relative z-10 flex flex-col items-center gap-6 py-14 text-center text-primary-foreground">
          <h3 className="font-heading text-3xl font-bold">Recibe ofertas exclusivas</h3>
          <p className="max-w-md text-primary-foreground/80">Suscríbete y obtén un 10% de descuento en tu primera compra, además de promociones para tu moto.</p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
