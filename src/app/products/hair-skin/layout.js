import { categories, pageMeta } from '@/components/premium/catalog';

const category = categories.find((item) => item.id === 'hair-skin');
export const metadata = pageMeta(
  category.title + ' supplements', category.intro,
  '/products/hair-skin/', category.format === 'powder' ? '/protein-image.jpeg' : undefined
);

export default function Layout({ children }) {
  return children;
}
