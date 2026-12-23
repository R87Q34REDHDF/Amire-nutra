import Link from 'next/link';
import { ArrowUpRight, FileText, Files, ClipboardCheck, ArrowDown } from 'lucide-react';
import { pageInfo, Enquiry, Questions } from '../about/Company';
import styles from '../about/company.module.css';

export const metadata = pageInfo('certifications', 'Quality documents and certificates',
  'Review Admire Nutra’s ISO, HACCP and GMP documents and ask for records specific to your facility, product or batch.');

const files = [
  ['ISO 9001:2015', 'Quality management system', 'IN2651135', 'ADMIRE NUTRA 9001 FINAL.pdf'],
  ['ISO 22000:2018', 'Food safety management system', 'IN2652612', 'ADMIRE NUTRA 22000 FINAL.pdf'],
  ['HACCP', 'Food safety hazard analysis and control', 'IN2652611', 'ADMIRE NUTRA HACCP FINAL.pdf'],
  ['WHO-GMP', 'Good manufacturing practice assessment', 'IN2651134', 'ADMIRE NUTRA GMP FINAL.pdf'],
];

const questions = [
  ['Which activities does the FSSAI licence list?', 'The Alpha-1 central licence lists wholesale, distribution and retail. For a manufacturing project, ask for the licence covering the proposed production site and product category.'],
  ['Can I request a certificate of analysis?', 'Include the product, batch number and test results you need. For a new project, send your test specifications so the team can review them before production.'],
  ['What if my importer needs a specific document?', 'Share the destination, importer checklist and any required document format. Confirm the issuing body and scope your importer accepts before placing an order.'],
  ['Can I include a mark on my packaging?', 'Ask for written confirmation of the scope and permission to use the specific mark before approving artwork.'],
];

export default function Certifications() {
  return (
    <>
      <section className="an-section an-soft">
        <div className="an-wrap grid items-center gap-9 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <p className="an-kicker">Quality records</p>
            <h1 className="an-title mt-5 text-balance">Certificates and licences</h1>
            <p className="an-lead mt-5 max-w-2xl">Review the records for Admire Nutra in Greater Noida. For a specific order, ask for documents that match the production site, product and batch.</p>
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a className="an-btn" href="#documents">View records <ArrowDown size={17} aria-hidden="true" /></a>
              <Enquiry secondary topic="Quality documentation">Request documents</Enquiry>
            </div>
          </div>
          <aside className="an-card p-6 sm:p-9">
            <ClipboardCheck size={35} className="mb-5 text-[var(--plum)]" aria-hidden="true" />
            <h2 className="mb-4 text-2xl font-bold">Before you approve a supplier</h2>
            <ol className="grid gap-4">
              {['Match the named address to the site you need.', 'Check the activities and products covered.', 'Confirm current status with the issuer.'].map((item, i) => (
                <li className="flex items-baseline gap-4 border-t border-[var(--line)] pt-4 text-[var(--muted)]" key={item}>
                  <span className={styles.number} aria-hidden="true">0{i + 1}</span>{item}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
      <section id="documents" className="an-wrap an-section">
        <p className="an-kicker">Document library</p>
        <h2 className="an-h2 mt-4 mb-4">Quality and food safety</h2>
        <p className={styles.copy}>These third-party assessments list E-179, Alpha-1, Greater Noida. Each PDF opens in a new tab.</p>
        <ul className="mt-8 border-t border-[var(--line)]">
          {files.map(([title, description, number, name]) => (
            <li key={name} className="border-b border-[var(--line)]">
              <a href={'/certificates/' + encodeURIComponent(name)} target="_blank" rel="noopener noreferrer"
                className="group grid items-center gap-4 py-6 hover:bg-[var(--mist)] sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_1fr_auto]">
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[var(--mist)] text-[var(--plum)] group-hover:bg-white">
                    <FileText size={23} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold">{title}</h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">Reference {number}</p>
                  </div>
                </div>
                <p className="text-[var(--muted)] sm:col-start-1 sm:row-start-2 lg:col-start-auto lg:row-start-auto">{description}</p>
                <span className="an-link sm:col-start-2 sm:row-span-2 sm:row-start-1 lg:col-start-3 lg:row-span-1">Open PDF <ArrowUpRight size={17} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
        <div className="an-soft mt-10 flex flex-wrap items-center justify-between gap-5 rounded-[18px] p-6 sm:p-9">
          <div className="max-w-2xl">
            <h3 className="mb-3 flex items-center gap-3 text-xl font-bold"><Files size={21} aria-hidden="true" />Business records</h3>
            <p className={styles.copy}>Request the FSSAI trade licence for wholesale, distribution and retail, or a copy of the Udyam registration for your supplier file.</p>
          </div>
          <Link className="an-link" href="/contact/?topic=FSSAI%20or%20Udyam%20records">Request a copy <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </section>
      <Questions title="Checking a document" entries={questions} topic="Certificate enquiry" />
    </>
  );
}
