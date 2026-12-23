import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { getProductForm } from '@/data/productForms';
import FormatVisual from '@/components/products/FormatVisual';
import { Checklist, DetailHero, Questions, Related } from './CatalogueUI';
import { enquiry } from './catalog';
import JsonLd from '@/components/JsonLd';

export default function PremiumProductPage({ category }) {
  const { title, intro, choices, formulae, format, altFormat, question, answer } = category;
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'ItemList', name: title,
        itemListElement: formulae.map(([name], i) => ({ '@type': 'ListItem', position: i + 1, name })),
      }} />
      <DetailHero parentPath="/products/" parent="All products" title={title}
        intro={intro} cta="Request a quote" secondary={['Explore formats', '/range-of-products/']}>
        <FormatVisual id={format} priority />
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[var(--plum)]">
          {getProductForm(format).name} format
        </figcaption>
      </DetailHero>
      <section className="an-section">
        <div className="an-wrap grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-20">
          <div>
            <p className="an-kicker">Formulation ideas</p>
            <h2 className="an-h2 mt-4">Explore the range</h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">Choose a concept to include in your enquiry. Ingredients, quantities and availability are confirmed during review.</p>
            <ul className="mt-8 grid gap-3">
              {formulae.map(([name, description]) => (
                <li key={name}>
                  <Link href={enquiry(title + ' — ' + name)} className="an-card group flex items-center justify-between gap-5 px-5 py-5">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight group-hover:text-[var(--plum)]">{name}</h3>
                      <p className="mt-1 text-[15px] leading-6 text-[var(--muted)]">{description}</p>
                    </div>
                    <span className="sr-only">Enquire about {name}</span>
                    <ArrowUpRight className="shrink-0 text-[var(--plum)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" size={21} />
                  </Link>
                </li>
              ))}
            </ul>
            <Questions items={[[question, answer]]} />
          </div>
          <Checklist title="Your product brief" items={choices} topic={title} />
        </div>
      </section>
      <Related title="Compare formats" links={[format, altFormat].map((id) => [getProductForm(id).name, '/range-of-products/' + id + '/'])} />
    </>
  );
}
