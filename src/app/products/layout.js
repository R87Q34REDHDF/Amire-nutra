import { pageMeta } from '@/components/premium/catalog';

export const metadata = pageMeta(
  'Private label supplement catalogue',
  'Compare supplement categories and search formula ideas for your brand by ingredient, market or product name.',
  '/products/'
);

export default function Layout({ children }) {
  return children;
}
