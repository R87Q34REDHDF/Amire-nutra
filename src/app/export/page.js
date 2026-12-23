import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronDown, Plane, Ship, Truck, FileText } from 'lucide-react';
import { pageInfo, Hero, Enquiry, Questions } from '../about/Company';
import styles from '../about/company.module.css';

export const metadata = pageInfo('export', 'Supplement exports for distributors and brands',
  'Plan an export enquiry with your destination, product format, quantities, packaging, importer documents and freight preferences.');

const planning = [
  ['Market and formula', 'Share the destination country, intended sales channel and ingredient restrictions from your importer. Identify any changes to the formulation before sampling.'],
  ['Packaging and artwork', 'Confirm label language, unit count, packaging materials, barcode and carton markings with your local partner before artwork approval.'],
  ['Production and documents', 'Agree on the batch specification, testing requirements and paperwork for your shipment. Include the importer’s checklist with your enquiry.'],
  ['Freight and handover', 'Specify the delivery city or port, target arrival date and preferred carrier. Confirm who will handle transport, insurance and customs at each stage.'],
];
const concepts = [
  ['Multivitamin complex', 'Tablet', 'tablet', 'List the nutrients to include, preferred tablet size and number of tablets per bottle.'],
  ['Omega-3 fish oil', 'Softgel', 'softgel', 'Specify the oil source, target composition, shell preference and count per pack.'],
  ['Probiotic blend', 'Capsule', 'capsule', 'Include the strain list, preferred capsule material, shelf life and storage conditions.'],
  ['Protein powder', 'Powder', 'powder', 'Choose a protein source, flavour and serving size, then compare tubs with resealable pouches.'],
  ['Calcium and vitamin D', 'Tablet', 'tablet', 'Share the preferred ingredient forms, tablet finish and retail pack size.'],
  ['Antioxidant complex', 'Sachet', 'sachet', 'Describe the ingredient blend, flavour, serving weight and number of sachets per carton.'],
];
const questions = [
  ['Can you supply my destination?', 'Send the destination country, nearest port or city and product format. The team can review feasibility and documentation needs with you before quoting.'],
  ['What is the minimum export quantity?', 'The minimum depends on the formula, batch size, packaging and destination. Send quantities for each variant and explain whether this is a trial shipment or a repeat order.'],
  ['Which documents can I request?', 'Send your importer’s checklist. Ask about an invoice, packing list, certificate of analysis, safety data sheet or specific quality records, as applicable to your order.'],
  ['Can you adapt an existing formula?', 'Yes, share the ingredient list, restrictions, label requirements and local preferences for review before sampling.'],
  ['How do we compare shipping options?', 'Include carton dimensions or expected volume, the destination and your target arrival date. Ask for available routes and a separate freight estimate.'],
];

export default function ExportPage() {
  return (
    <>
      <Hero eyebrow="International supply" title="Supplement exports for your market"
        intro="Tell us where your products will be sold. We can review the formula, packaging, importer documents and freight options for that destination."
        src="/blog-post2.jpeg" alt="Technician operating a product packing line">
        <Enquiry topic="Export enquiry">Discuss an export order</Enquiry>
        <a className="an-btn an-outline" href="#formats">See product options</a>
      </Hero>
      <section className="an-wrap an-section grid items-start gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <p className="an-kicker">Planning an order</p>
          <h2 className="an-h2 mt-4 mb-5 text-balance">What your importer needs</h2>
          <p className={styles.copy}>Start with the local requirements and work back to a production brief. Your importer can confirm the documents, labelling and reviews needed for that market.</p>
          <Link className="an-link mt-6" href="/certifications/"><FileText size={18} aria-hidden="true" /> Review quality documents</Link>
        </div>
        <ol className="border-t border-[var(--line)]">
          {planning.map(([heading, copy], i) => (
            <li key={heading} className="flex items-baseline gap-5 border-b border-[var(--line)] py-5">
              <span className={styles.number} aria-hidden="true">0{i + 1}</span>
              <div>
                <h3 className="mb-2 text-xl font-bold">{heading}</h3>
                <p className={styles.copy}>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section id="formats" className="an-soft an-section">
        <div className="an-wrap">
          <p className="an-kicker">Product examples</p>
          <h2 className="an-h2 mt-4 mb-4">Build your export brief</h2>
          <p className={styles.copy}>Open a product example to see which details to include. Confirm availability for your market with the team.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {concepts.map(([name, format, slug, text]) => (
              <details key={name} className={'an-card ' + styles.concept}>
                <summary>
                  <span>
                    <span className="mb-2 block text-sm font-semibold text-[var(--plum)]">{format}</span>
                    {name}
                  </span>
                  <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <div>
                  <p className={styles.copy}>{text}</p>
                  <div className="mt-5 flex flex-col items-start gap-4">
                    <Link className="an-link" href={'/range-of-products/' + slug + '/'}>Explore {format.toLowerCase()} options <ArrowUpRight size={17} aria-hidden="true" /></Link>
                    <Link className="an-link" href={'/contact/?topic=' + encodeURIComponent(name + ' export enquiry')}>Enquire about this product <ArrowRight size={17} aria-hidden="true" /></Link>
                  </div>
                </div>
              </details>
            ))}
          </div>
          <Link className="an-link mt-7" href="/customize/">Start a custom brief <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <section className="an-wrap an-section">
        <p className="an-kicker">Delivery planning</p>
        <h2 className="an-h2 mt-4 mb-8">Compare freight options</h2>
        <div className="grid gap-7 md:grid-cols-3">
          {[
            [Plane, 'Air freight', 'For samples or time-sensitive shipments, share the destination airport and required arrival date.'],
            [Ship, 'Sea freight', 'For larger consignments, provide a destination port and estimated carton or pallet count.'],
            [Truck, 'Road freight', 'For overland routes, include the delivery address and any specific border or warehouse requirements.'],
          ].map(([Icon, title, text]) => (
            <article key={title} className="border-t border-[var(--line)] pt-6">
              <Icon size={26} className="mb-5 text-[var(--plum)]" aria-hidden="true" />
              <h3 className="mb-3 text-xl font-bold">{title}</h3>
              <p className={styles.copy}>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <Questions title="Export enquiries" entries={questions} topic="International supply" label="Contact the export team" />
    </>
  );
}
