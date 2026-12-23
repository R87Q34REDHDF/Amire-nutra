import { categories, pageMeta } from '@/components/premium/catalog';

const category = categories.find((item) => item.id === 'pediatric');
export const metadata = pageMeta(
  category.title + ' supplements', category.intro,
  '/products/pediatric/', category.format === 'powder' ? '/protein-image.jpeg' : undefined
);

export default function Layout({ children }) {
  return children;
}
