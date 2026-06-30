import './globals.css';
import { Poppins } from 'next/font/google';
import { GeistSans } from 'geist/font/sans';
import { Providers } from './providers';
import RacePreloader from '@/components/race-preloader';
import SiteHeader from '@/components/site-header';
import CartDrawer from '@/components/cart-drawer';
import SiteFooter from '@/components/site-footer';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata = {
  title: 'RACO | Refacciones y equipo para tu moto',
  description:
    'Tienda en línea de refacciones, llantas, frenos, aceites, cascos y motos. Calidad de marcas líderes con envío a todo el país.',
  manifest: '/site.webmanifest',
  appleWebApp: { title: 'RACO' },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport = {
  themeColor: '#2b368c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${poppins.variable} ${GeistSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: 'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);' }} />
      </head>
      <body>
        <Providers>
          <RacePreloader />
          <SiteHeader />
          <CartDrawer />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
