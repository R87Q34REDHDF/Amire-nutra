'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Baby, Bone, Dumbbell, Eye, HeartPulse, Leaf, Search, ShieldPlus, Sparkles } from 'lucide-react';
import { categories, enquiry } from '@/components/premium/catalog';

const icons = {
  sports: Dumbbell, pediatric: Baby, orthopedics: Bone, immunity: ShieldPlus,
  cardio: HeartPulse, 'hair-skin': Sparkles, hepatic: Leaf, eye: Eye,
};
const segments = ['All', 'Performance', 'Wellness', 'Vegan', 'Beauty', 'Energy'];

function words(value) {
  return value.toLowerCase()
    .replace(/paediatric/g, 'pediatric')
    .replace(/omega[ -]?3/g, 'omega3')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export default function ProductFinder() {
  const [term, setTerm] = useState('');
  const [segment, setSegment] = useState('All');
  const query = words(term).split(' ').filter(Boolean);
  const matching = categories.map((category) => {
    const formulae = category.formulae.filter(([name, detail, type]) => {
      if (segment !== 'All' && segment !== type) return false;
      const index = words([category.id, category.title, category.format, category.altFormat, name, detail, type].join(' '));
      return query.every((part) => index.includes(part));
    });
    return { ...category, formulae };
  }).filter((category) => category.formulae.length);
  const count = matching.reduce((n, category) => n + category.formulae.length, 0);
  const filtered = Boolean(term) || segment !== 'All';

  function clear() {
    setTerm('');
    setSegment('All');
  }

  return (
    <section aria-label="Product finder" className="an-section">
      <div className="an-wrap">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <label className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-[var(--line)] bg-white px-4 focus-within:border-[var(--plum)] lg:max-w-sm">
            <Search size={19} className="shrink-0 text-[var(--plum)]" />
            <span className="sr-only">Search products and ingredients</span>
            <input type="search" value={term} onChange={(event) => setTerm(event.target.value)}
              placeholder="Search products or ingredients" className="min-w-0 flex-1 py-3.5 text-base placeholder:text-[var(--muted)]"/>
          </label>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Product filters">
            {segments.map((item) => (
              <button key={item} type="button" onClick={() => setSegment(item)} aria-pressed={segment === item}
                className={'min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ' + (segment === item
                  ? 'border-[var(--plum)] bg-[var(--plum)] text-white'
                  : 'border-[var(--line)] bg-white text-[var(--muted)] hover:border-[var(--plum)]')}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-5 mb-6 flex min-h-11 flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-3 text-sm">
          <p role="status" className="text-[var(--muted)]">{count} formula {count === 1 ? 'idea' : 'ideas'} in {matching.length} {matching.length === 1 ? 'category' : 'categories'}</p>
          {filtered && <button type="button" className="an-link min-h-11" onClick={clear}>Clear filters</button>}
        </div>
        {matching.length > 0 ? (
          <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {matching.map(({ id, title, formulae }) => {
              const Icon = icons[id];
              return (
                <article key={id} className="an-card flex h-full min-w-0 flex-col p-6">
                  <Link href={'/products/' + id + '/'} className="group block">
                    <div className="flex items-center justify-between text-[var(--plum)]">
                      <span className="an-soft grid size-12 place-items-center rounded-xl">
                        <Icon strokeWidth={1.7} size={25} />
                      </span>
                      <ArrowUpRight size={20} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                    <h2 className="mt-5 text-xl leading-tight font-semibold tracking-tight group-hover:text-[var(--plum)]">{title}</h2>
                    <p className="mt-3 text-[15px] leading-6 text-[var(--muted)]">{formulae.map(([name]) => name).join(' · ')}</p>
                  </Link>
                  <div className="mt-auto pt-5">
                    <Link className="an-link min-h-11 text-sm" href={enquiry(formulae.length === 1 ? title + ' — ' + formulae[0][0] : title)}>
                      Request a quote<span className="sr-only"> for {title}</span>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="an-soft rounded-2xl p-8 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">No matching products</h2>
            <p className="my-4 text-[var(--muted)]">Try another ingredient, clear the filters or send us a custom brief.</p>
            <Link className="an-btn" href="/services/custom-formulation/">Explore custom formulation <ArrowUpRight size={17} /></Link>
          </div>
        )}
      </div>
    </section>
  );
}
