import { notFound } from 'next/navigation';
import { getProduct, getRelated, PRODUCTS } from '@/lib/products';
import ProductDetailClient from '@/components/product-detail-client';

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: 'Producto no encontrado | RACO' };
  return { title: `${p.name} | RACO`, description: p.shortDescription };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = getRelated(product);
  return <ProductDetailClient product={product} related={related} />;
}
