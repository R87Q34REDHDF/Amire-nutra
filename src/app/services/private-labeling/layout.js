import { services } from '@/components/premium/services';
import { pageMeta } from '@/components/premium/catalog';

const service = services.find((item) => item.id === 'private-labeling');
export const metadata = pageMeta(
  service.title, service.intro,
  '/services/private-labeling/', service.photo
);

export default function Layout({ children }) {
  return children;
}
