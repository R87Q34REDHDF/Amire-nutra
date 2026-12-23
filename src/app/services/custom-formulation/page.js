import { services } from '@/components/premium/services';
import PremiumServicePage from '@/components/premium/PremiumServicePage';

const service = services.find((item) => item.id === 'custom-formulation');

export default function ServicePage() {
  return <PremiumServicePage service={service} />;
}
