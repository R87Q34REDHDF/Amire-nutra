import { services } from '@/components/premium/services';
import { pageMeta } from '@/components/premium/catalog';

const service = services.find((item) => item.id === 'third-party-mfg');
export const metadata = pageMeta(
  service.title, service.intro,
  '/services/third-party-mfg/', service.photo
);

export default function Layout({ children }) {
  return children;
}
