'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, CircleCheck, Mail, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import API from '@/services/api';
import { location, sales } from '@/data/site';
import styles from './Enquiry.module.css';

export default function ContactSection({ standalone = false, topic = '' }) {
  const Heading = standalone ? 'h1' : 'h2';
  const [status, setStatus] = useState('idle');
  const [service, setService] = useState(topic);
  const message = useRef(null);
  const busy = status === 'sending';
  const visit = service === 'Site visit';

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries(
      Array.from(new FormData(event.currentTarget), ([key, value]) => [key, value.trim()])
    );
    setStatus('sending');
    try {
      const result = await API.post('/queries/', values, { timeout: 15000 });
      if (!result.data?._id) throw new Error('Missing enquiry reference');
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  function startVisit() {
    setService('Site visit');
    setStatus('idle');
    requestAnimationFrame(() => {
      message.current?.focus({ preventScroll: true });
      message.current?.scrollIntoView({ block: 'center' });
    });
  }

  return (
    <section id="contact" className="an-section an-soft" aria-labelledby="enquiry-title">
      <div className="an-wrap grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <span className="an-kicker">{standalone ? 'Contact Admire Nutra' : 'Request a quote'}</span>
          <Heading id="enquiry-title" className={standalone ? 'an-title mt-5' : 'an-h2 mt-5'}>
            Tell us about your product.
          </Heading>
          <p className="an-lead mt-5 max-w-md">
            Share your preferred format, first batch size and target launch date. If you’re still weighing options, tell us where you need help.
          </p>
          <div className="mt-8 grid gap-4 text-[15px] font-semibold">
            <a href={'mailto:' + sales.email} className="flex w-fit items-center gap-4 hover:underline">
              <span className={styles.infoIcon}><Mail size={19} /></span>
              <span className="break-all">{sales.email}</span>
            </a>
            <a href={'tel:' + sales.phone} className="flex w-fit items-center gap-4 hover:underline">
              <span className={styles.infoIcon}><Phone size={19} /></span> {sales.display}
            </a>
            <a href={'tel:' + sales.alternate} className="flex w-fit items-center gap-4 hover:underline">
              <span className={styles.infoIcon}><Phone size={19} /></span> {sales.alternateDisplay}
            </a>
            <div className="flex items-start gap-4">
              <span className={styles.infoIcon}><MapPin size={19} /></span>
              <div className="grid min-w-0 pt-1">
                <strong>{location.label}</strong>
                <address className="mt-1 max-w-sm text-[var(--muted)] not-italic">{location.address}</address>
                {standalone && <button className="an-link mt-1 w-fit" type="button" onClick={startVisit} disabled={busy}>
                  Request a site visit <ArrowRight size={16} />
                </button>}
              </div>
            </div>
            {standalone && <div className="flex flex-wrap gap-3 pt-2">
              <a className="an-btn an-outline" href={location.directionsUrl} target="_blank" rel="noopener noreferrer"
                aria-label="Get directions to Admire Nutra office in Sector 63, Noida">
                Get Directions <Navigation size={17} />
              </a>
              <a className="an-btn an-outline" href={'https://wa.me/' + sales.phone.slice(1)} target="_blank" rel="noopener noreferrer"
                aria-label="Contact Admire Nutra on WhatsApp">
                WhatsApp <MessageCircle size={17} />
              </a>
            </div>}
          </div>
        </div>
        <div className={'an-card ' + styles.panel}>
          {status === 'sent' ? (
            <div role="status" className="py-8">
              <CircleCheck className="mb-5 text-[var(--plum)]" size={40} />
              <h2 className="text-2xl font-bold">Enquiry received</h2>
              <p className="my-5 text-[var(--muted)]">
                {visit ? 'Please wait for confirmation of your visit before travelling.' : 'Thank you. The team can now review your requirements and contact you.'}
              </p>
              <button type="button" className="an-btn an-outline" onClick={() => { setService(''); setStatus('idle'); }}>
                Send another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={submit} aria-busy={busy} aria-label="Project enquiry">
              <fieldset disabled={busy} className="grid min-w-0 gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className={styles.field}>Full name
                    <input type="text" name="name" required autoComplete="name" pattern=".*\S.*" maxLength={100} />
                  </label>
                  <label className={styles.field}>Work email
                    <input type="email" name="email" required autoComplete="email" maxLength={254} />
                  </label>
                  <label className={styles.field}><span>Company <small>(optional)</small></span>
                    <input type="text" name="company" autoComplete="organization" maxLength={140} />
                  </label>
                  <label className={styles.field}><span>Phone <small>(optional)</small></span>
                    <input type="tel" name="phone" autoComplete="tel" minLength={7} maxLength={30} pattern="(?=(?:\D*\d){7,15}\D*$)\+?[\d \(\)\.\-]+" title="Use 7 to 15 digits with an optional country code." />
                  </label>
                </div>
                <label className={styles.field}>Product or service
                  <input name="service" value={service} onChange={e => setService(e.target.value)}
                    list="enquiry-services" placeholder="e.g. Private label protein powder" maxLength={160} required pattern=".*\S.*" />
                </label>
                <datalist id="enquiry-services">
                  {['Third-party manufacturing', 'Private labelling', 'Custom formulation', 'Bulk manufacturing', 'Packaging design', 'Lab testing', 'Export', 'Site visit', 'General enquiry'].map(value => <option key={value} value={value} />)}
                </datalist>
                <label className={styles.field}>{visit ? 'Preferred dates and number of visitors' : 'What do you need?'}
                  <textarea ref={message} name="message" rows={4} required maxLength={4000}
                    onChange={e => e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please add a short message.')}
                    placeholder={visit ? 'Share two possible dates and the purpose of your visit.' : 'Include any questions about quantities, samples or packaging.'} />
                </label>
                {status === 'error' && (
                  <p role="alert" className={styles.error}>
                    We couldn’t confirm your enquiry. Your details are still here. Please retry or email <a className="underline" href={'mailto:' + sales.email}>{sales.email}</a>.
                  </p>
                )}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button className="an-btn" type="submit" disabled={busy}>
                    {busy ? 'Sending…' : visit ? 'Send visit request' : 'Send enquiry'} <ArrowRight size={18} />
                  </button>
                  <Link className={'underline ' + styles.note} href="/privacy/">Privacy policy</Link>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
