import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageInfo, Enquiry, Questions } from '../about/Company';
import styles from '../about/company.module.css';

export const metadata = pageInfo('leaders', 'Leadership team',
  'Meet the founders of Admire Nutra and find the right contact for a formulation, quality or manufacturing discussion.');

// Supplied names and responsibilities only. Use approved portraits and bios once available.
const founders = [
  ['AT', 'Ashish Tiwari', 'Product development and manufacturing',
    'Ashish focuses on formulation, process development and production. His work connects the first sample with the practical requirements of a larger batch.'],
  ['ST', 'Shashwat Tiwari', 'Quality and business partnerships',
    'Shashwat focuses on quality assurance, product strategy and partnerships. His work connects a brand’s launch plans with the documentation and production support it needs.'],
];

const areas = [
  ['Formulation', 'Discuss an ingredient list, a flavour reference or a target serving size.', '/services/custom-formulation/'],
  ['Quality records', 'Check the scope of an assessment or request documents for a specific batch.', '/certifications/'],
  ['Production planning', 'Review sample approval, batch quantities and dispatch requirements.', '/process/'],
];

const questions = [
  ['Can I request a meeting with a director?', 'Include your preferred time and the decision you want to discuss. The team can confirm availability and suggest the right person for the call.'],
  ['How should I share a confidential formula?', 'Start with a general brief. Ask the team to agree on confidentiality terms and a suitable way to exchange files before sharing proprietary details.'],
  ['What if I plan to increase production later?', 'Share your first order estimate and expected repeat volumes. The team can review batch sizes, sourcing and pack quantities for both stages.'],
];

export default function Leaders() {
  return (
    <>
      <section className="an-soft an-section">
        <div className="an-wrap">
          <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="an-kicker">Leadership</p>
              <h1 className="an-title mt-5">Meet the founders</h1>
              <p className="an-lead mt-5 max-w-2xl">Ashish and Shashwat Tiwari lead product development, quality and brand partnerships at Admire Nutra.</p>
            </div>
            <div><Enquiry topic="Leadership meeting">Request a meeting</Enquiry></div>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {founders.map(([initials, name, role, bio]) => (
              <article className="an-card p-6 lg:p-10" key={name}>
                <div className="flex flex-wrap items-center gap-5">
                  <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-[var(--plum)] text-xl font-semibold text-white lg:size-20 lg:text-2xl">{initials}</span>
                  <div>
                    <h2 className="mb-1 text-2xl font-bold lg:text-3xl">{name}</h2>
                    <p className="text-sm font-semibold text-[var(--plum)]">Founder &amp; Director</p>
                  </div>
                </div>
                <div className="mt-6 border-t border-[var(--line)] pt-6">
                  <h3 className="mb-3 text-lg font-bold">{role}</h3>
                  <p className={styles.copy}>{bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="an-wrap an-section grid items-start gap-9 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <p className="an-kicker">Project support</p>
          <h2 className="an-h2 mt-4 mb-6 text-balance">What would you like to discuss?</h2>
          <Link className="an-link" href="/about/">About Admire Nutra <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <div className="border-t border-[var(--line)]">
          {areas.map(([name, text, href]) => (
            <Link className="block border-b border-[var(--line)] py-5 hover:border-[var(--plum)]" href={href} key={name}>
              <h3 className="mb-1 flex items-center justify-between gap-4 text-xl font-bold text-[var(--plum)]">{name}<ArrowUpRight size={18} aria-hidden="true" /></h3>
              <p className={styles.copy}>{text}</p>
            </Link>
          ))}
        </div>
      </section>
      <Questions title="Planning a conversation" entries={questions} topic="Project consultation" />
    </>
  );
}
