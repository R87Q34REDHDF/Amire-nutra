'use client';

import {useState} from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {usePathname} from 'next/navigation';
import {ArrowUp, ArrowUpRight, Calculator, ChevronDown, Mail, MapPin, Navigation, Phone, UserRound} from 'lucide-react';
import {services, company, categories} from '@/data/navigation';
import {isAccount, location, sales} from '@/data/site';
import GoogleMap from '@/components/common/GoogleMap';
import s from './Footer.module.css';

const productLinks = [
  ...categories.slice(0, 4), ['Product catalogue', '/products/'],
  ...categories.slice(4), ['Dosage formats', '/range-of-products/'],
];
const groups = [
  ['Services', services],
  ['Products', productLinks],
  ['Company', [...company, ['Journal', '/blog/']]],
];

function LinkGroup({title, links}) {
  const content = () => (
    <ul className={title === 'Products' ? s.products : undefined}>
      {links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}
    </ul>
  );
  return <div>
    <div className={s.desktopGroup}>
      <h2 className={s.heading}>{title}</h2>
      {content()}
    </div>
    <details className={s.mobileGroup}>
      <summary className={s.heading}>{title}<ChevronDown size={16} aria-hidden="true"/></summary>
      {content()}
    </details>
  </div>;
}

export default function Footer() {
  const path = usePathname();
  const [mapOpen, setMapOpen] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  if (isAccount(path)) return null;

  function toggleMap() {
    if (!mapOpen) setMapLoaded(true);
    setMapOpen(!mapOpen);
  }

  function backToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.querySelector('header a')?.focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: reducedMotion ? 'instant' : 'smooth'});
  }

  return <footer className={s.footer} data-site-footer>
    <div className="an-wrap">
      <div className={s.brandRow}>
        <div className={s.brand}>
          <Link className={s.logo} href="/"><Image src="/admire-nutra-logo.png" width={145} height={56} alt="Admire Nutra home"/></Link>
          <p>Formulation, manufacturing and private labelling for nutraceutical and sports nutrition brands.</p>
        </div>
        <svg className={s.molecule} width="148" height="64" viewBox="0 0 148 64" fill="none" aria-hidden="true">
          <path d="m36 12 18 10v20L36 52 18 42V22L36 12Zm18 10 19-11 18 10v20L73 51 54 42m37-21 20-8 15 11m-35 17 16 11M18 22 8 16" stroke="currentColor" strokeWidth="1.4"/>
          <g fill="currentColor"><circle cx="36" cy="12" r="3"/><circle cx="73" cy="11" r="3"/><circle cx="111" cy="13" r="3"/><circle cx="126" cy="24" r="3"/><circle cx="107" cy="52" r="3"/><circle cx="8" cy="16" r="3"/><circle cx="36" cy="52" r="3"/></g>
        </svg>
        <div className={s.actions}>
          <Link className={s.outline} href="/customize/"><Calculator size={17} aria-hidden="true"/>Estimate a Batch</Link>
          <Link className={s.primary} href="/contact/">Request a Quote<ArrowUpRight size={17} aria-hidden="true"/></Link>
        </div>
        <div className={s.contactDock} data-footer-contact-dock/>
      </div>

      <nav className={s.grid} aria-label="Footer">
        {groups.map(([title, links]) => <LinkGroup key={title} title={title} links={links}/>)}
        <div className={s.contact}>
          <h2 className={s.heading}>Get in Touch</h2>
          <ul>
            <li><a href={'mailto:'+sales.email}><Mail size={16} aria-hidden="true"/>{sales.email}</a></li>
            <li><a href={'tel:'+sales.phone}><Phone size={16} aria-hidden="true"/>{sales.display}</a></li>
            <li><a href={'tel:'+sales.alternate}><Phone size={16} aria-hidden="true"/>{sales.alternateDisplay}</a></li>
            <li><Link href="/portal/dashboard/"><UserRound size={16} aria-hidden="true"/>Client Portal<ArrowUpRight size={15} aria-hidden="true"/></Link></li>
          </ul>
        </div>
      </nav>

      <div className={s.location}>
        <div className={s.address}>
          <MapPin size={22} aria-hidden="true"/>
          <div>
            <strong className={s.addressLabel}>{location.label}</strong>
            <address>{location.address}</address>
          </div>
        </div>
        <div className={s.actions}>
          <button className={s.outline} type="button" aria-expanded={mapOpen} aria-controls="footer-office-map" onClick={toggleMap}>
            {mapOpen ? 'Hide Map' : 'Show Map'}<ChevronDown size={16} aria-hidden="true"/>
          </button>
          <a className={s.outline} href={location.directionsUrl} target="_blank" rel="noopener noreferrer">
            Get Directions<Navigation size={16} aria-hidden="true"/>
          </a>
        </div>
      </div>
      <div id="footer-office-map" className={s.mapPanel} data-open={mapOpen} inert={!mapOpen}>
        <div>{mapLoaded && <GoogleMap className={s.map}/>}</div>
      </div>

      <div className={s.legal}>
        <p>© {new Date().getFullYear()} Admire Nutra Private Limited.</p>
        <Link href="/privacy/">Privacy Policy</Link>
        <Link href="/terms/">Terms of Service</Link>
        <button type="button" onClick={backToTop}>Back to Top<ArrowUp size={16} aria-hidden="true"/></button>
      </div>
    </div>
  </footer>;
}
