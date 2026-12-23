'use client';

import {useEffect, useRef} from 'react';
import {Users} from 'lucide-react';
import s from './Home.module.css';

export default function ClientCount() {
  const number = useRef(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.IntersectionObserver) return;
    const element = number.current;
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const update = now => {
        const progress = Math.min(1, (now - start) / 700);
        element.textContent = Math.floor(progress * 50) + '+';
        if (progress < 1) frame = requestAnimationFrame(update);
      };
      frame = requestAnimationFrame(update);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.textContent = '50+';
    };
  }, []);

  return <div className={s.clientTrust}>
    <Users size={20} aria-hidden="true"/>
    <strong><span className="sr-only">50+</span><span ref={number} aria-hidden="true">50+</span></strong>
    <span>Trusted Clients</span>
  </div>;
}
