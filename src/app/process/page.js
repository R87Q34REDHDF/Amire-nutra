import Link from 'next/link';
import { ArrowDown, ArrowRight, FileCheck2, ListChecks, PackageCheck } from 'lucide-react';
import { pageInfo, Hero, Questions } from '../about/Company';
import styles from '../about/company.module.css';

export const metadata = pageInfo('process', 'Supplement manufacturing process',
  'Follow a supplement brief through formulation, sampling, production, quality checks and dispatch. See what to prepare for each decision.');

const stages = [
  ['Product brief', 'Tell us who the product is for, where you plan to sell it and how many units you need. We review the format, ingredients and pack size with you.', 'Target quantity and pack format'],
  ['Formula and costing', 'Compare an existing formula with a custom blend. Review ingredient sourcing, testing, minimum quantities and packaging costs before choosing a route.', 'Formula brief and commercial terms'],
  ['Samples and artwork', 'Check the sample against your brief. For a powder, that might include taste, texture and how it mixes. Review the label and pack design alongside it.', 'Approved sample and artwork'],
  ['Production and testing', 'The production team follows the agreed batch specification. Checks vary by format, from blend consistency to fill weight and pack seals.', 'Product specification and test records'],
  ['Packing and dispatch', 'Confirm the final unit count, carton markings, delivery address and paperwork. Agree on the shipment details before the batch leaves the site.', 'Packing list and dispatch details'],
];

const checks = [
  [ListChecks, 'Incoming materials', 'Agree on ingredient specifications and the supplier documents needed before the batch starts.'],
  [PackageCheck, 'During production', 'Select checks that fit the format, such as tablet weight, powder uniformity or sachet seals.'],
  [FileCheck2, 'Batch release', 'Confirm which test results and certificates of analysis your team needs for release.'],
];

const questions = [
  ['What do I need for a first conversation?', 'A product idea, intended market and estimated quantity are enough to start. Add a preferred flavour, serving size or pack reference if you have one.'],
  ['How many samples are included?', 'The scope depends on the formula and number of variants. Confirm the sample count, trial fees and revision terms in the quotation.'],
  ['Can I nominate an ingredient supplier?', 'Send the ingredient specification and supplier details for review. Confirm suitability and sourcing arrangements before ordering materials.'],
  ['When can I expect delivery?', 'Ask for a project schedule covering sampling, approvals, ingredient availability, packaging and testing. Changes to artwork or ingredients can move the dispatch date.'],
];

export default function Process() {
  return (
    <>
      <Hero eyebrow="Manufacturing process" title="From your first brief to a finished batch"
        intro="Follow the five stages of a supplement order. Each one ends with a decision or document that helps you plan the next step."
        src="/Reverse Engineering.jpeg" alt="Production technician checking stainless steel processing equipment">
        <a className="an-btn" href="#stages">Explore the stages <ArrowDown size={17} aria-hidden="true" /></a>
        <Link href="/customize/" className="an-btn an-outline">Build a brief</Link>
      </Hero>
      <section id="stages" className="an-wrap an-section">
        <p className="an-kicker">Project timeline</p>
        <h2 className="an-h2 mt-4 mb-9">What to review at each stage</h2>
        <ol className="border-t border-[var(--line)]">
          {stages.map(([name, copy, approval], i) => (
            <li key={name} className="grid items-start gap-4 border-b border-[var(--line)] py-7 sm:grid-cols-[2rem_1fr] lg:grid-cols-[3rem_1fr_1.7fr_1fr] lg:gap-9 lg:py-9">
              <span className="mt-1 font-bold text-[var(--plum)] tabular-nums" aria-hidden="true">0{i + 1}</span>
              <h3 className="text-[1.4rem] leading-tight font-bold">{name}</h3>
              <p className={styles.copy + ' sm:col-start-2 lg:col-start-auto'}>{copy}</p>
              <div className="border-l-2 border-[var(--orange)] pl-4 sm:col-start-2 lg:col-start-auto">
                <p className="mb-1 text-sm text-[var(--muted)]">Review together</p>
                <p className="font-semibold">{approval}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="an-soft an-section">
        <div className="an-wrap">
          <p className="an-kicker">Quality planning</p>
          <h2 className="an-h2 mt-4 mb-8">Checks for your batch</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {checks.map(([Icon, label, text]) => (
              <article key={label} className="an-card p-6 lg:p-8">
                <Icon size={27} className="mb-6 text-[var(--plum)]" aria-hidden="true" />
                <h3 className="mb-3 text-xl font-bold">{label}</h3>
                <p className={styles.copy}>{text}</p>
              </article>
            ))}
          </div>
          <Link className="an-link mt-7" href="/services/lab-testing/">Explore testing options <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <Questions title="Samples and timing" topic="Production schedule and samples" entries={questions} />
    </>
  );
}
