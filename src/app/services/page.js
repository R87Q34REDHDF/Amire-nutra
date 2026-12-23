import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { services } from '@/components/premium/services';
import { Intro, Questions } from '@/components/premium/CatalogueUI';

export default function ServicesPage() {
  return (
    <>
      <Intro label="Our services" title="Supplement manufacturing">
        <p>Choose where you need help, from an early formulation brief to a production run for an established brand.</p>
        <Link className="an-link mt-5" href="/process/">See the full process <ArrowRight size={17} /></Link>
      </Intro>
      <section aria-label="Manufacturing services" className="an-section">
        <div className="an-wrap grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.id} href={'/services/' + service.id + '/'} className="an-card group overflow-hidden">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image src={service.photo} alt={service.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
              </div>
              <div className="p-6">
                <h2 className="flex items-start justify-between gap-3 text-[21px] font-semibold leading-tight tracking-tight group-hover:text-[var(--plum)]">
                  {service.title}<ArrowUpRight className="mt-1 shrink-0 text-[var(--plum)]" size={19} />
                </h2>
                <p className="mt-3 leading-7 text-[var(--muted)]">{service.short}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="an-section an-soft">
        <div className="an-wrap grid gap-5 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="an-kicker">Project planning</p>
            <h2 className="an-h2 mt-4">Where should I start?</h2>
            <Link href="/contact/?topic=Manufacturing%20options" className="an-btn mt-6">Discuss your project <ArrowRight size={17}/></Link>
          </div>
          <Questions items={[
            ['I have a brand but no formula. Which service fits?', 'Choose private labelling to explore existing blends. For a specific taste, texture or ingredient list, start with custom formulation.'],
            ['I have an approved recipe. Can you make it?', 'Start with third-party manufacturing for a packed product. If you plan to pack the blend yourself, ask about bulk manufacturing.'],
            ['How can I compare quotes?', 'Request the same number of servings, pack type and order volume for each option. Ask about development, testing, artwork and shipping fees separately.'],
            ['What if I want to export?', 'Include the destination country, pack language and documents requested by your distributor. The team can review those needs before quoting.'],
          ]}/>
        </div>
      </section>
    </>
  );
}
