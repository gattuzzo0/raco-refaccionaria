import Link from 'next/link';
import { CATEGORIES } from '@/lib/products';
import Logo from '@/components/logo';
import WhatsAppButton from '@/components/whatsapp-button';

function SocialIcon({ href = '#', children, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition hover:bg-secondary hover:text-secondary-foreground"
    >
      {children}
    </a>
  );
}

export default function SiteFooter() {
  const company = [
    { label: 'Sobre RACO', href: '/tienda' },
    { label: 'Sucursales', href: '/tienda' },
    { label: 'Trabaja con nosotros', href: '/tienda' },
    { label: 'Blog mecánico', href: '/tienda' },
  ];
  const help = [
    { label: 'Envíos y devoluciones', href: '/tienda' },
    { label: 'Garantías', href: '/tienda' },
    { label: 'Preguntas frecuentes', href: '/tienda' },
    { label: 'Contacto', href: '/tienda' },
  ];

  return (
    <footer className="relative overflow-hidden bg-primary-dark text-primary-foreground">
      <div className="pointer-events-none absolute inset-0 gear-pattern opacity-[0.05]" />
      <div className="container relative z-10 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <Logo asLink={false} />
            </div>
            <p className="max-w-sm text-sm text-primary-foreground/70">
              Refacciones, llantas, frenos, aceites, cascos y motos de las mejores marcas. Calidad y servicio para que tu moto siempre rinda al máximo.
            </p>
            <div className="mt-6 flex gap-3">
              <SocialIcon href="https://www.facebook.com/motorefaccionesRACO/photos" label="Facebook"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M13 22v-8h2.7l.4-3H13V9c0-.9.3-1.5 1.6-1.5H16V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H7v3h2.8v8H13z" /></svg></SocialIcon>
              <SocialIcon href="https://www.instagram.com/grupo_raco/" label="Instagram"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg></SocialIcon>
              <SocialIcon href="https://www.tiktok.com/@racomotors" label="TikTok"><svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" /></svg></SocialIcon>
              <WhatsAppButton
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground transition hover:bg-secondary hover:text-secondary-foreground"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15l-1 4 4.1-1A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-2.4.6.6-2.4-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2l-.1-.5-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2c0 1.3 1 2.6 1.1 2.8.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.4-.2z" /></svg>
              </WhatsAppButton>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wide text-secondary">Categorías</h3>
            <ul className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              {CATEGORIES.slice(0, 6).map((c) => (
                <li key={c.slug}><Link href={`/tienda?categoria=${c.slug}`} className="transition hover:text-primary-foreground">{c.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wide text-secondary">Empresa</h3>
            <ul className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              {company.map((l) => (<li key={l.label}><Link href={l.href} className="transition hover:text-primary-foreground">{l.label}</Link></li>))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-heading text-sm font-semibold uppercase tracking-wide text-secondary">Ayuda</h3>
            <ul className="flex flex-col gap-2 text-sm text-primary-foreground/70">
              {help.map((l) => (<li key={l.label}><Link href={l.href} className="transition hover:text-primary-foreground">{l.label}</Link></li>))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/15 pt-6 text-sm text-primary-foreground/60 md:flex-row">
          <p>&copy; {new Date().getFullYear()} RACO. Todos los derechos reservados.</p>
          <p className="flex items-center gap-4"><span>Aviso de privacidad</span><span>Términos y condiciones</span></p>
        </div>
      </div>
    </footer>
  );
}
