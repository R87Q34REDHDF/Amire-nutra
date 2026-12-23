import { services } from '@/components/premium/services';
import { pageMeta } from '@/components/premium/catalog';

const service = services.find((item) => item.id === 'lab-testing');
export const metadata = pageMeta(
  service.title, service.intro,
  '/services/lab-testing/', service.photo
);

export default function Layout({ children }) {
  return children;
}
