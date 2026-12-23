import { categories, pageMeta } from '@/components/premium/catalog';

const category = categories.find((item) => item.id === 'immunity');
export const metadata = pageMeta(
  category.title + ' supplements', category.intro,
  '/products/immunity/', category.format === 'powder' ? '/protein-image.jpeg' : undefined
);

export default function Layout({ children }) {
  return children;
}
