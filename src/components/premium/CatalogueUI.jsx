import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { enquiry } from './catalog';

export function Intro({ label, title, children }) {
  return (
    <section className="an-soft an-section">
      <div className="an-wrap grid items-end gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <p className="an-kicker">{label}</p>
          <h1 className="an-title mt-4">{title}</h1>
        </div>
        <div className="an-lead max-w-xl">{children}</div>
      </div>
    </section>
  );
}

export function DetailHero({ parentPath, parent, title, intro, topic, cta, secondary, children }) {
  return (
    <section className="an-section an-soft">
      <div className="an-wrap grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Link href={parentPath} className="an-kicker hover:underline">{parent}</Link>
          <h1 className="an-title mt-5 text-balance [overflow-wrap:anywhere]">{title}</h1>
          <p className="an-lead mt-5 max-w-xl">{intro}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={enquiry(topic || title)} className="an-btn">{cta}<ArrowRight size={17} /></Link>
            <Link href={secondary[1]} className="an-btn an-outline">{secondary[0]}</Link>
          </div>
        </div>
        <figure className="relative aspect-[3/2] overflow-hidden rounded-[20px]">{children}</figure>
      </div>
    </section>
  );
}

export function Checklist({ title, items, topic, linkLabel = 'Share your brief' }) {
  return (
    <aside className="an-card self-start p-6 sm:p-8">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <ul className="my-6 space-y-4">
        {items.map((item) => (
          <li className="flex gap-3 text-[15px] leading-6 text-[var(--muted)]" key={item}>
            <Check className="mt-1 shrink-0 text-[var(--plum)]" size={17} />{item}
          </li>
        ))}
      </ul>
      <Link href={enquiry(topic)} className="an-link">{linkLabel}<ArrowUpRight size={17} /></Link>
    </aside>
  );
}

export function Questions({ items }) {
  return (
    <div className="mt-8 border-t border-[var(--line)]">
      {items.map(([question, answer]) => (
        <details key={question} className="group border-b border-[var(--line)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
            {question}<ChevronDown size={19} className="shrink-0 text-[var(--plum)] group-open:rotate-180" />
          </summary>
          <p className="max-w-prose pb-6 leading-7 text-[var(--muted)]">{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Related({ title, links }) {
  return (
    <section className="an-section an-soft">
      <div className="an-wrap">
        <h2 className="an-h2">{title}</h2>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="an-card group flex items-center justify-between gap-4 p-5 font-semibold hover:text-[var(--plum)] sm:px-7 sm:text-lg">
              {label}<ArrowUpRight size={19} className="shrink-0 text-[var(--plum)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
