import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Intro, Questions } from '@/components/premium/CatalogueUI';
import ProductFinder from '@/components/products/ProductFinder';

export default function ProductsPage() {
  return (
    <>
      <Intro label="Product catalogue" title="Private label supplements">
        <p>Start with a product category or look up an ingredient. Each range includes formula ideas and packaging options to discuss with our team.</p>
        <Link href="/range-of-products/" className="an-link mt-5">Browse by format <ArrowRight size={17} /></Link>
      </Intro>
      <ProductFinder />
      <section className="an-section an-soft">
        <div className="an-wrap grid gap-4 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="an-kicker">Planning a launch</p>
            <h2 className="an-h2 mt-4">From sample to shelf</h2>
            <Link className="an-btn mt-6" href="/customize/">Build a product <ArrowRight size={17} /></Link>
          </div>
          <Questions items={[
            ['What is the minimum order?', 'The minimum depends on the blend, pack and number of flavours. Include the quantity for each version so the team can quote the runs separately.'],
            ['Which packaging can I choose?', 'Compare jars, pouches, sachets, bottles and blister packs. Share your preferred material, fill weight and artwork for a packaging review.'],
            ['When can I expect delivery?', 'The team will check ingredient availability, sampling, label approval and shipping to your destination before confirming a schedule.'],
            ['How do I request a vegan formulation?', 'Specify your ingredient exclusions and any sourcing or certification documents you need. Ask the team to confirm these requirements for the exact product before ordering.'],
          ]} />
        </div>
      </section>
    </>
  );
}
