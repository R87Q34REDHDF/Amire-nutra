import Image from 'next/image';
import { services } from './services';
import { Checklist, DetailHero, Questions, Related } from './CatalogueUI';
import JsonLd from '@/components/JsonLd';

export default function PremiumServicePage({ service }) {
  const { title, photo, alt, intro, checklist, steps, faq, related } = service;
  const relatedServices = related.map((id) => services.find((entry) => entry.id === id));
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service', name: title, description: intro,
        provider: { '@type': 'Organization', name: 'Admire Nutra' },
      }} />
      <DetailHero parentPath="/services/" parent="All services" title={title}
        intro={intro} cta="Request a quote" secondary={['See the process', '/process/']}>
        <Image src={photo} alt={alt} fill priority sizes="(min-width: 1024px) 48vw, 100vw" className="object-cover" />
      </DetailHero>
      <section className="an-section">
        <div className="an-wrap grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-20">
          <div>
            <p className="an-kicker">Project scope</p>
            <h2 className="an-h2 mt-4">How it works</h2>
            <ol className="mt-8 space-y-6">
              {steps.map(([heading, description], i) => (
                <li key={heading} className="grid grid-cols-[2.5rem_1fr] gap-4 border-t border-[var(--line)] pt-6">
                  <span className="grid size-10 place-items-center rounded-full bg-[var(--mist)] text-sm font-bold tabular-nums text-[var(--plum)]">0{i + 1}</span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight">{heading}</h3>
                    <p className="mt-2 leading-7 text-[var(--muted)]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Questions items={[faq]} />
          </div>
          <Checklist title="What to send us" items={checklist} topic={title} />
        </div>
      </section>
      <Related title="Related services" links={relatedServices.map((entry) => [entry.title, '/services/' + entry.id + '/'])} />
    </>
  );
}
