import { ArrowUpRight, ChevronDown, MapPin, Navigation } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import GoogleMap from '@/components/common/GoogleMap';
import ContactSection from '@/components/common/home/ContactSection';
import styles from '@/components/common/home/Enquiry.module.css';
import { location } from '@/data/site';

const channels = [
  ['Project support', 'Batch records and documentation', 'support@admirenutra.com'],
  ['General enquiries', 'Partnerships and company information', 'info@admirenutra.com'],
  ['Media', 'Press and interview requests', 'pr@admirenutra.com'],
];

const questions = [
  ['What should I send for a quote?', 'Include your product idea, pack size, first order quantity and target market. You can also ask the team to compare different formats.'],
  ['Can I request a sample?', 'Include the flavour, texture or pack you want to try. Ask the team to confirm sample availability, cost and timing before ordering.'],
  ['How do I discuss a confidential formula?', 'Request a non-disclosure agreement before sharing ingredient ratios or other proprietary details. Keep your initial enquiry general.'],
  ['How do I arrange a site visit?', 'Choose “Request a site visit” above and share your preferred dates, visitor count and purpose. Please wait for confirmation before making travel plans.'],
];

export default async function ContactPage({ searchParams }) {
  const { topic } = await searchParams;
  const subject = typeof topic === 'string' ? topic.replace(/\s+/g, ' ').trim().slice(0, 160) : '';
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: questions.map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
        })),
      }} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'Contact Admire Nutra',
        about: {
          '@type': 'LocalBusiness',
          name: 'Admire Nutra',
          address: {
            '@type': 'PostalAddress',
            streetAddress: location.streetAddress,
            addressLocality: location.city,
            addressRegion: location.state,
            postalCode: location.postalCode,
            addressCountry: location.country,
          },
          geo: { '@type': 'GeoCoordinates', latitude: location.latitude, longitude: location.longitude },
        },
      }} />
      <ContactSection standalone topic={subject} key={subject} />

      <section className="an-section an-wrap">
        <span className="an-kicker">Contact directory</span>
        <h2 className="an-h2 mt-4">Reach the right team.</h2>
        <div className="mt-9 grid gap-8 md:grid-cols-3">
          {channels.map(([label, purpose, email]) => (
            <div key={label} className="min-w-0 border-t border-[var(--line)] pt-6">
              <h3 className="text-xl font-bold">{label}</h3>
              <p className="my-3 text-[var(--muted)]">{purpose}</p>
              <a className="an-link" href={'mailto:' + email}>
                <span className="break-all">{email}</span> <ArrowUpRight size={16} className="shrink-0" />
              </a>
            </div>
          ))}
        </div>
      </section>

      <section className="an-soft an-section" aria-labelledby="office-map-title">
        <div className="an-wrap grid items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
          <div className="grid gap-7">
            <div>
              <span className="an-kicker">Visit our office</span>
              <h2 id="office-map-title" className="an-h2 mt-4">{location.cityLabel}</h2>
              <div className="mt-5 flex max-w-2xl items-start gap-3 text-[var(--muted)]">
                <MapPin className="mt-1 shrink-0 text-[var(--plum)]" size={20} aria-hidden="true" />
                <address className="not-italic leading-7">{location.address}</address>
              </div>
            </div>
            <a className="an-btn an-outline justify-self-start" href={location.directionsUrl} target="_blank" rel="noopener noreferrer"
              aria-label="Get directions to Admire Nutra office in Sector 63, Noida">
              Get Directions <Navigation size={18} aria-hidden="true" />
            </a>
          </div>
          <GoogleMap className="min-h-[320px] lg:min-h-[400px]" />
        </div>
      </section>

      <section className="an-wrap an-section grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <span className="an-kicker">Common questions</span>
          <h2 className="an-h2 mt-4">Before you enquire</h2>
        </div>
        <div className={styles.faq}>
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={20} className="shrink-0" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
