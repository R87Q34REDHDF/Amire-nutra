import { categories } from '@/components/premium/catalog';
import PremiumProductPage from '@/components/premium/PremiumProductPage';

const category = categories.find((item) => item.id === 'pediatric');

export default function ProductPage() {
  return <PremiumProductPage category={category} />;
}
