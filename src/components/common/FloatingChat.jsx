'use client';

import {usePathname} from 'next/navigation';
import {useEffect,useState} from 'react';
import {createPortal} from 'react-dom';
import {Phone} from 'lucide-react';
import {categories, formats, services} from '@/data/navigation';
import {isAccount, sales} from '@/data/site';
import WhatsAppIcon from './ui/WhatsAppIcon';
import s from './layout/Frame.module.css';

export default function FloatingChat() {
  const path = usePathname();
  const [dock, setDock] = useState(null);

  useEffect(() => {
    const footer = document.querySelector('[data-site-footer]');
    const slot = footer?.querySelector('[data-footer-contact-dock]');
    if (!slot) return;
    const observer = new IntersectionObserver(([entry]) => setDock(entry.isIntersecting ? slot : null));
    observer.observe(footer);
    return () => observer.disconnect();
  }, [path]);

  if (isAccount(path)) return null;

  const normalize = url => url.replace(/\/$/, '');
  const topic = [...categories, ...formats, ...services].find(([, url]) => normalize(url) === normalize(path))?.[0];
  const message = topic
    ? `Hello Admire Nutra, I am interested in ${topic}. Please share more details.`
    : 'Hello Admire Nutra, I am interested in your supplement manufacturing and private-label services. Please share more details.';

  const actions = <aside className={dock ? s.quickContact+' '+s.dockedContact : s.quickContact} aria-label="Quick contact">
    <a className={s.quickWhatsApp} title="Chat on WhatsApp" aria-label="Chat on WhatsApp"
      href={`https://wa.me/${sales.phone.slice(1)}?text=${encodeURIComponent(message)}`}
      target="_blank" rel="noopener noreferrer"><WhatsAppIcon size={24}/></a>
    <a className={s.quickCall} title="Call Us" aria-label="Call Us" href={`tel:${sales.phone}`}>
      <Phone size={22} aria-hidden="true"/>
    </a>
  </aside>;
  return dock ? createPortal(actions, dock) : actions;
}
