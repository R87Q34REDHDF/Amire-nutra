import { categories, pageMeta } from '@/components/premium/catalog';

const category = categories.find((item) => item.id === 'orthopedics');
export const metadata = pageMeta(
  category.title + ' supplements', category.intro,
  '/products/orthopedics/', category.format === 'powder' ? '/protein-image.jpeg' : undefined
);

export default function Layout({ children }) {
  return children;
}
