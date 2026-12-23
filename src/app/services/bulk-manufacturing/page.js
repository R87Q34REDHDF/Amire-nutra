import { services } from '@/components/premium/services';
import PremiumServicePage from '@/components/premium/PremiumServicePage';

const service = services.find((item) => item.id === 'bulk-manufacturing');

export default function ServicePage() {
  return <PremiumServicePage service={service} />;
}
