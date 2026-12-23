import { categories } from '@/components/premium/catalog';
import PremiumProductPage from '@/components/premium/PremiumProductPage';

const category = categories.find((item) => item.id === 'sports');

export default function ProductPage() {
  return <PremiumProductPage category={category} />;
}
