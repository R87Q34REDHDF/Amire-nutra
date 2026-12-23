'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, BadgeIndianRupee, Check, CircleCheck, ImagePlus, X } from 'lucide-react';
import API from '@/services/api';
import { sales } from '@/data/site';
import styles from '@/components/common/home/Enquiry.module.css';

const prices = {
  'Whey Protein Concentrate': 1200,
  'Whey Protein Isolate': 1800,
  'Mass Gainer': 800,
  'Plant Protein': 1500,
  'Pre-Workout': 2000,
};
const discounts = { '50': 0, '100': 10, '500': 25, '1000+': 40 };
const packs = ['Standard Tub (2lb)', 'Large Tub (5lb)', 'Pouch (1kg)', 'Box (30 Sachet)'];
const steps = ['Product', 'Brand', 'Contact'];
const titles = ['Choose your product', 'Add your brand details', 'Where should we send the quote?'];
const defaults = {
  productType: 'Whey Protein Concentrate', quantity: '100', packaging: packs[0],
  brandName: '', specialNotes: '', customerName: '', email: '', phone: '',
};
const money = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

function estimate({ productType, quantity }) {
  const units = Number.parseInt(quantity, 10);
  const rate = prices[productType];
  const subtotal = units * rate;
  const discount = Math.round(subtotal * discounts[quantity] / 100);
  return { units, rate, subtotal, discount, total: subtotal - discount };
}

function Summary({ fields, budget }) {
  const { productType, quantity, packaging, brandName } = fields;
  return (
    <aside className={styles.quote} aria-label="Cost breakdown">
      <div className="flex items-center gap-2 text-sm font-semibold text-[#e5ddea]">
        <BadgeIndianRupee size={20} className="text-[#ffbc8e]" /> Estimated batch cost
      </div>
      <output className="mt-4 block text-4xl font-bold tracking-tight sm:text-5xl" aria-live="polite">
        {money.format(budget.total)}
      </output>
      <p className="mt-2 text-sm text-[#e5ddea]">
        {money.format(budget.total / budget.units)} per unit for {budget.units.toLocaleString('en-IN')} units
      </p>
      <div className="my-6 border-y border-white/20 py-6">
        {brandName.trim() && <p className="mb-2 text-sm text-[#ffbc8e]">{brandName}</p>}
        <p className="text-lg font-bold">{productType}</p>
        <p className="mt-2 text-sm text-[#e5ddea]">{packaging} · {quantity} units</p>
      </div>
      <dl>
        <div><dt>Base rate</dt><dd>{money.format(budget.rate)}</dd></div>
        <div><dt>Subtotal</dt><dd>{money.format(budget.subtotal)}</dd></div>
        <div><dt>Volume discount ({discounts[quantity]}%)</dt><dd>{budget.discount ? '−' : ''}{money.format(budget.discount)}</dd></div>
      </dl>
      <p className="mt-5 border-t border-white/20 pt-6 text-sm leading-6 text-[#e5ddea]">
        {quantity === '1000+' && 'For 1,000+ units, the estimate covers the first 1,000 only. '}
        This estimate uses the selected product and quantity. Packaging changes, custom labels, tax and shipping may affect the final quote.
      </p>
    </aside>
  );
}

export default function CustomizePage() {
  const [fields, setFields] = useState(defaults);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState('idle');
  const [logo, setLogo] = useState('');
  const [previewError, setPreviewError] = useState(false);
  const heading = useRef(null);
  const busy = status === 'sending';
  const budget = estimate(fields);

  useEffect(() => {
    if (!logo) return;
    return () => URL.revokeObjectURL(logo);
  }, [logo]);

  function preview(file) {
    if (!file) return;
    const supported = ['image/png', 'image/jpeg', 'image/webp'].includes(file.type);
    setPreviewError(!supported);
    setLogo(supported ? URL.createObjectURL(file) : '');
  }

  function bind(name) {
    return {
      name,
      value: fields[name],
      onChange: event => setFields({ ...fields, [name]: event.target.value }),
    };
  }

  function navigate(next, nextStatus = 'idle') {
    setStep(next);
    setStatus(nextStatus);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: 'start' });
    });
  }

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    if (step < 2) {
      navigate(step + 1);
      return;
    }

    const { customerName, phone, email, productType, packaging, quantity, brandName, specialNotes } = fields;
    setStatus('sending');
    try {
      const result = await API.post('/orders/', {
        customerName: customerName.trim(),
        email: email.trim(),
        productType,
        formula: specialNotes.trim(),
        quantity: budget.units,
        packaging,
        totalPrice: budget.total,
        details: {
          phone: phone.trim(), brandName: brandName.trim(),
          specialNotes: specialNotes.trim(), quantityTier: quantity,
        },
      }, { timeout: 15000 });
      if (!result.data?._id) throw new Error('Missing quote reference');
      setLogo('');
      navigate(2, 'sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="an-section an-soft">
      <div className="an-wrap">
        <span className="an-kicker">Supplement builder</span>
        <h1 className="an-title mt-4">Plan your first batch.</h1>
        <p className="an-lead mt-4 max-w-2xl">
          Compare five powder blends and see how quantity affects your estimate. Send your brief for a confirmed quote.
        </p>

        <div className="mt-9 grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <div className={'an-card ' + styles.panel}>
            {status === 'sent' ? (
              <div className="py-6" role="status">
                <CircleCheck size={42} className="mb-5 text-[var(--plum)]" />
                <h2 className="an-h2 scroll-mt-10" ref={heading} tabIndex={-1}>Quote request received</h2>
                <p className="my-5 break-words leading-7 text-[var(--muted)]">
                  Thank you, {fields.customerName}. The team can now review your brief for {fields.brandName} and reply to {fields.email}.
                </p>
                <button type="button" className="an-btn" onClick={() => {
                  setFields(defaults);
                  setPreviewError(false);
                  navigate(0);
                }}>
                  Plan another batch <ArrowRight size={18} />
                </button>
              </div>
            ) : (
              <form aria-label="Manufacturing quote" onSubmit={submit} aria-busy={busy}>
                <ol className="mb-7 grid grid-cols-3 gap-3" aria-label="Quote progress">
                  {steps.map((label, index) => (
                    <li key={label} aria-current={index === step ? 'step' : undefined}
                      className={'flex items-center gap-1.5 border-b-2 pb-3 text-xs font-semibold sm:text-sm ' +
                        (index <= step ? 'border-[var(--plum)] text-[var(--plum)]' : 'border-[var(--line)] text-[var(--muted)]')}>
                      {index < step ? <Check size={14} aria-label="Completed" /> : <span>{index + 1}.</span>} {label}
                    </li>
                  ))}
                </ol>
                <h2 className="mb-6 scroll-mt-16 text-2xl font-bold sm:text-3xl" tabIndex={-1} ref={heading}>
                  {titles[step]}
                </h2>

                <fieldset className="grid min-w-0 gap-6" key={step} disabled={busy}>
                  {step === 0 && (
                    <>
                      <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
                        <label className={styles.field}>Powder blend
                          <select {...bind('productType')}>
                            {Object.keys(prices).map(name => <option key={name}>{name}</option>)}
                          </select>
                        </label>
                        <label className={styles.field}>Batch size
                          <select {...bind('quantity')}>
                            {Object.keys(discounts).map(q => <option key={q} value={q}>{q} units</option>)}
                          </select>
                        </label>
                      </div>
                      <fieldset className="min-w-0">
                        <legend className="mb-3 text-sm font-bold">Packaging</legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {packs.map(pack => (
                            <label className={styles.option} key={pack}>
                              <input type="radio" value={pack} name="packaging" checked={fields.packaging === pack}
                                onChange={() => setFields({ ...fields, packaging: pack })} />
                              {pack}
                            </label>
                          ))}
                        </div>
                      </fieldset>
                      <p className={styles.note}>
                        Need capsules, tablets or another format? <Link className="underline" href="/contact/?topic=Other%20formats">Ask for a custom quote.</Link>
                      </p>
                    </>
                  )}

                  {step === 1 && (
                    <>
                      <label className={styles.field}>Brand name
                        <input {...bind('brandName')} type="text" required autoComplete="organization" pattern=".*\S.*" maxLength={120} />
                      </label>
                      <div>
                        <label className={'flex items-center gap-4 ' + styles.file}
                          onDragOver={event => event.preventDefault()}
                          onDrop={event => { event.preventDefault(); preview(event.dataTransfer.files[0]); }}>
                          <input className="sr-only" type="file" accept="image/png,image/jpeg,image/webp"
                            onChange={event => { preview(event.target.files[0]); event.target.value = ''; }} />
                          {logo ? (
                            <Image src={logo} width={64} height={64} alt="Local logo preview" unoptimized className="h-16 w-16 rounded-lg bg-white object-contain p-1"
                              onError={() => { setLogo(''); setPreviewError(true); }} />
                          ) : <ImagePlus size={24} className="shrink-0 text-[var(--plum)]" />}
                          <span className="text-sm font-semibold">
                            {logo ? 'Choose a different logo' : 'Preview a logo (optional)'}
                            <span className={'mt-1 block ' + styles.note}>Choose or drop a PNG, JPG or WebP here. The file stays on this device.</span>
                          </span>
                        </label>
                        {previewError && <p className="mt-2 text-sm text-rose-800" role="alert">Choose a valid PNG, JPG or WebP file.</p>}
                        {logo && <button type="button" className="an-link mt-3" onClick={() => setLogo('')}><X size={15} /> Remove preview</button>}
                      </div>
                      <label className={styles.field}><span>Project notes <small>(optional)</small></span>
                        <textarea {...bind('specialNotes')} rows={4} maxLength={4000}
                          placeholder="Preferred flavour, exact quantity, target launch date or packaging details" />
                      </label>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <label className={styles.field}>Full name
                        <input {...bind('customerName')} type="text" autoComplete="name" required pattern=".*\S.*" maxLength={100} />
                      </label>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <label className={styles.field}>Work email
                          <input {...bind('email')} type="email" autoComplete="email" required maxLength={254} />
                        </label>
                        <label className={styles.field}>Phone
                          <input {...bind('phone')} type="tel" autoComplete="tel" required minLength={7} maxLength={30}
                            pattern="(?=(?:\D*\d){7,15}\D*$)\+?[\d \(\)\.\-]+" title="Use 7 to 15 digits with an optional country code." />
                        </label>
                      </div>
                      <p className={styles.note}>
                        This request is for pricing only. You can review the offer before committing to production. <Link className="underline" href="/privacy/">Privacy policy</Link>
                      </p>
                    </>
                  )}
                  {status === 'error' && (
                    <p role="alert" className={styles.error}>
                      We couldn’t confirm your request. Your brief is still here. Try again or email <a className="underline" href={'mailto:' + sales.email}>{sales.email}</a>.
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-6">
                    {step > 0 && <button type="button" className="an-link" onClick={() => navigate(step - 1)}><ArrowLeft size={16} /> Back</button>}
                    <button className="an-btn ml-auto" type="submit" disabled={busy}>
                      {busy ? 'Sending…' : step === 2 ? 'Request a quote' : 'Continue'} <ArrowRight size={17} />
                    </button>
                  </div>
                </fieldset>
              </form>
            )}
          </div>
          <Summary fields={fields} budget={budget} />
        </div>
      </div>
    </section>
  );
}
