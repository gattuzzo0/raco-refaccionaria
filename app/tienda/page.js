import TiendaClient from '@/components/tienda-client';

export const metadata = {
  title: 'Tienda | RACO',
  description: 'Explora refacciones, llantas, frenos, aceites, cascos y motos. Filtra por categoría, marca, tipo y precio.',
};

export default async function TiendaPage({ searchParams }) {
  const sp = (await searchParams) || {};
  const categoria = Array.isArray(sp.categoria) ? sp.categoria[0] : sp.categoria || '';
  const tipo = Array.isArray(sp.tipo) ? sp.tipo[0] : sp.tipo || '';
  const q = Array.isArray(sp.q) ? sp.q[0] : sp.q || '';
  return <TiendaClient key={`${categoria}|${tipo}|${q}`} categoria={categoria} tipo={tipo} q={q} />;
}
