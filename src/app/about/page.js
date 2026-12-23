import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Navigation } from 'lucide-react';
import { pageInfo, Hero, Questions } from './Company';
import styles from './company.module.css';
import { location } from '@/data/site';

export const metadata = pageInfo('about', 'About Admire Nutra',
  'Meet the Greater Noida team helping supplement brands develop formulas, choose packaging and plan production.');

const routes = [
  ['Private labelling', 'Start with an existing formula, choose your pack size and prepare the label for your brand.', '/services/private-labeling/'],
  ['Custom formulation', 'Bring an ingredient list or a flavour reference. Develop a sample and agree on a specification before scaling up.', '/services/custom-formulation/'],
  ['Contract manufacturing', 'Share an approved formula, production quantity and testing requirements for a manufacturing plan.', '/services/third-party-mfg/'],
];
const questions = [
  ['Which product formats can we discuss?', 'The range includes powders, tablets, capsules, softgels and sachets. Bring a serving size and a packaging preference so we can narrow down the options.'],
  ['What determines my minimum order?', 'The product format, batch size, ingredients and packaging all affect the minimum. Tell us how many finished units you need for each flavour or variant.'],
  ['How soon can I plan a launch?', 'Allow time for sampling, approval, ingredient sourcing, packaging and final checks. Share your target date so the team can review the schedule with you.'],
  ['Can I choose my packaging?', 'Yes. We can discuss jars, bottles, pouches, blister packs and sachets, as well as artwork and labelling requirements.'],
  ['How can I check the quality records?', 'View the documents on our certificates page. For a specific batch, ask about the product specification, agreed tests and certificate of analysis.'],
];

export default function About() {
  return (
    <>
      <Hero eyebrow="About Admire Nutra" title="A manufacturing partner for supplement brands"
        intro="Our Greater Noida team helps you plan the formula, sample, packaging and production for your brand. Start with an idea or bring a specification you already use."
        src="/blog-post1.jpeg" alt="Technician examining a stainless steel mixing vessel">
        <Link href="/process/" className="an-btn">See how we work <ArrowRight size={17} aria-hidden="true" /></Link>
        <Link href="/leaders/" className="an-btn an-outline">Meet the team</Link>
      </Hero>
      <section className="an-wrap an-section">
        <p className="an-kicker">Ways to work together</p>
        <h2 className="an-h2 mt-4 mb-9 text-balance">Where are you starting?</h2>
        <div className="grid gap-7 md:grid-cols-3">
          {routes.map(([title, text, href], i) => (
            <Link key={href} href={href} className="group border-t border-[var(--line)] pt-6 hover:border-[var(--plum)]">
              <span className={styles.number}>0{i + 1}</span>
              <h3 className="mt-4 mb-3 flex items-center justify-between gap-3 text-xl font-bold text-[var(--plum)] lg:text-2xl">
                {title}<ArrowUpRight size={20} className="shrink-0" aria-hidden="true" />
              </h3>
              <p className={styles.copy}>{text}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="an-soft an-section">
        <div className="an-wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="an-kicker">Our location</p>
            <h2 className="an-h2 mt-4 mb-5">Based in Sector 63, Noida</h2>
            <p className={styles.copy}>For a visit, include your preferred date and what you would like to review. Wait for the team to confirm the location and time before you travel.</p>
            <Link href="/contact/?topic=Site%20visit" className="an-link mt-5">Request a site visit <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <div className="an-card flex gap-4 p-6 sm:p-8">
            <MapPin className="mt-1 shrink-0 text-[var(--plum)]" size={22} aria-hidden="true" />
            <div>
              <h3 className="mb-2 text-lg font-bold">{location.label}</h3>
              <address className="leading-7 text-[var(--muted)] not-italic">{location.address}</address>
              <a className="an-link mt-4" href={location.directionsUrl} target="_blank" rel="noopener noreferrer"
                aria-label="Get directions to Admire Nutra office in Sector 63, Noida">
                Get Directions <Navigation size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
      <Questions title="Planning your first order" entries={questions} topic="Manufacturing project" />
    </>
  );
}
