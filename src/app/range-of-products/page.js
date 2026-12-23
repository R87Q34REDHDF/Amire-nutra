import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Intro } from '@/components/premium/CatalogueUI';
import { productForms } from '@/data/productForms';
import FormatVisual from '@/components/products/FormatVisual';

export default function RangePage() {
  return (
    <>
      <Intro label="Product formats" title="Choose your format">
        <p>Compare the options for powders, oils and solid blends. Explore example products and pack sizes for each format.</p>
        <Link href="/products/" className="an-link mt-5">Browse the catalogue <ArrowRight size={17} /></Link>
      </Intro>
      <section className="an-section" aria-label="Compare product formats">
        <div className="an-wrap">
         <div className="grid grid-cols-2 gap-3 min-[640px]:grid-cols-3 min-[890px]:grid-cols-6 xl:gap-5">
          {productForms.map((product) => (
            <Link key={product.id} id={product.id} href={'/range-of-products/' + product.id + '/'} className="an-card group scroll-mt-28 overflow-hidden">
              <div className="aspect-[3/2] overflow-hidden">
                <FormatVisual id={product.id}/>
              </div>
              <div className="p-3 xl:p-4">
                <h2 className="flex items-start justify-between gap-1.5 text-sm font-semibold tracking-tight group-hover:text-[var(--plum)] min-[400px]:text-base">
                  <span className="min-w-0">{product.name}</span><ArrowUpRight aria-hidden="true" className="hidden shrink-0 text-[var(--plum)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 min-[400px]:block" size={17} />
                </h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{product.description}</p>
              </div>
            </Link>
          ))}
         </div>
          <div className="an-soft mt-7 flex flex-col items-start justify-center rounded-[18px] p-7 sm:p-9">
            <p className="an-kicker">Custom projects</p>
            <h2 className="my-5 text-3xl font-semibold tracking-tight">Need help deciding?</h2>
            <p className="mb-7 leading-7 text-[var(--muted)]">Tell us about your ingredients, how you want the product used and your target retail price.</p>
            <Link className="an-btn" href="/contact/?topic=Format%20selection">Discuss formats <ArrowRight size={17}/></Link>
          </div>
        </div>
      </section>
    </>
  );
}
