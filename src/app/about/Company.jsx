import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronDown, ArrowUpRight } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import styles from './company.module.css';

export function pageInfo(slug, title, description) {
  const url = '/' + slug + '/';
  return {
    title, description,
    keywords: undefined,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: 'website', siteName: 'Admire Nutra' },
    twitter: { card: 'summary', title, description },
  };
}

export function Hero({ eyebrow, title, intro, children, src, alt }) {
  return (
    <section className="an-soft an-section">
      <div className="an-wrap grid items-center gap-9 lg:grid-cols-[1.07fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <p className="an-kicker">{eyebrow}</p>
          <h1 className="an-title mt-5 text-balance">{title}</h1>
          <p className="an-lead mt-5 max-w-xl">{intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>
        </div>
        <Image src={src} alt={alt} width={920} height={690} sizes="(min-width: 1024px) 43vw, 90vw"
            loading="eager" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
      </div>
    </section>
  );
}

export function Enquiry({ topic, children, secondary = false }) {
  return (
    <Link className={secondary ? 'an-btn an-outline' : 'an-btn'} href={'/contact/?topic=' + encodeURIComponent(topic)}>
      {children}<ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}

export function Questions({ title, entries, topic, label = 'Ask our team' }) {
  return (
    <section className="an-section border-t border-[var(--line)] bg-white">
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: entries.map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
        })),
      }} />
      <div className="an-wrap grid gap-9 lg:grid-cols-[0.85fr_1.65fr] lg:gap-16">
        <div>
          <p className="an-kicker">Common questions</p>
          <h2 className="an-h2 mt-4 mb-6 text-balance">{title}</h2>
          <Enquiry topic={topic} secondary>{label}</Enquiry>
        </div>
        <div>
          {entries.map(([question, answer]) => (
            <details key={question} className={styles.question}>
              <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <p className={styles.copy}>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Policy({ title, intro, points, notesTitle, notes, context, topic, action, other, otherPath }) {
  const names = points.map(item => item.title).concat(notesTitle);
  const anchor = value => value.toLowerCase().replaceAll(' ', '-');
  return (
    <article className={styles.policy}>
      <header className="an-soft an-section">
        <div className="an-wrap">
          <p className="an-kicker">Company policies</p>
          <h1 className="an-title mt-5">{title}</h1>
          <p className="an-lead mt-5 max-w-2xl">{intro}</p>
        </div>
      </header>
      <div className="an-wrap an-section grid items-start gap-10 lg:grid-cols-[1fr_2.4fr] lg:gap-24">
        <nav aria-label="On this page" className="lg:sticky lg:top-28">
          <p className="mb-4 text-sm font-bold text-[var(--plum)]">On this page</p>
          <ol className="grid gap-x-5 sm:grid-cols-2 lg:grid-cols-1">
            {names.map((name, index) => (
              <li key={name}>
                <a className={styles.indexLink} href={'#' + anchor(name)}>
                  <span aria-hidden="true">0{index + 1}</span>{name}
                </a>
              </li>
            ))}
          </ol>
          <Link className="an-link mt-6" href={otherPath}>{other}<ArrowUpRight size={17} aria-hidden="true" /></Link>
        </nav>
        <div className="max-w-[74ch]">
          {points.map(({ title: heading, desc }) => (
            <section key={heading} id={anchor(heading)} className={styles.policySection}>
              <h2>{heading}</h2>
              <p className={styles.copy}>{desc}</p>
            </section>
          ))}
          <section id={anchor(notesTitle)} className={styles.policySection}>
            <h2>{notesTitle}</h2>
            <ul className="list-disc space-y-3 pl-5 leading-7 text-[var(--muted)] marker:text-[var(--orange)]">
              {notes.map(note => <li key={note}>{note}</li>)}
            </ul>
          </section>
          <div className="an-soft rounded-2xl p-6 sm:p-8">
            <p className="mb-5 leading-7">{context}</p>
            <Enquiry topic={topic}>{action}</Enquiry>
          </div>
        </div>
      </div>
    </article>
  );
}
