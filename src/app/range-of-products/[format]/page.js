import { pageMeta } from '@/components/premium/catalog';
import { notFound } from 'next/navigation';
import ProductFormDetail from '@/components/products/ProductFormDetail';
import { getProductForm, productForms } from '@/data/productForms';

export function generateStaticParams() {
  return productForms.map((product) => ({ format: product.id }));
}

export async function generateMetadata({ params }) {
  const { format } = await params;
  const product = getProductForm(format);
  if (!product) return {};

  return pageMeta(product.title, product.description, `/range-of-products/${product.id}/`, product.image);
}

export default async function ProductFormatPage({ params }) {
  const { format } = await params;
  const product = getProductForm(format);
  if (!product) notFound();
  return <ProductFormDetail product={product} />;
}
