import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { productForms } from '@/data/productForms';
import FormatVisual from './FormatVisual';
import { Checklist, DetailHero, Related } from '@/components/premium/CatalogueUI';
import { enquiry } from '@/components/premium/catalog';

export default function ProductFormDetail({ product }) {
  const { name, id, title, description, features, demoProducts } = product;
  return (
    <>
      <DetailHero parentPath="/range-of-products/" parent="All formats" title={title}
        intro={description} cta="Request a quote" secondary={['Explore packaging', '/services/packaging-design/']}>
        <FormatVisual id={id} priority />
      </DetailHero>
      <section className="an-section">
        <div className="an-wrap grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div>
            <p className="an-kicker">{product.eyebrow}</p>
            <h2 className="an-h2 mt-4">Example products</h2>
            <p className="mt-4 leading-7 text-[var(--muted)]">Choose an example to start your enquiry. Pack sizes are illustrative and can be discussed with the team.</p>
            <ul className="mt-8 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {demoProducts.map((item) => (
                <li key={item.name}>
                  <Link href={enquiry(name + ' — ' + item.name + ', ' + item.pack)} className="group flex items-center justify-between gap-5 py-6">
                    <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-[var(--muted)]">{item.category}</p>
                        <h3 className="mt-1 text-lg font-semibold tracking-tight group-hover:text-[var(--plum)]">{item.name}</h3>
                      </div>
                      <span className="text-sm font-semibold text-[var(--plum)]">{item.pack}</span>
                    </div>
                    <span className="sr-only">Start enquiry</span><ArrowUpRight size={19} className="shrink-0 text-[var(--plum)]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Checklist title="Options to discuss" items={features} topic={title} linkLabel="Discuss this format" />
        </div>
      </section>
      <Related title="Explore other formats" links={productForms.filter(item => item.id !== id).map(item => [item.name, '/range-of-products/' + item.id + '/'])} />
    </>
  );
}
