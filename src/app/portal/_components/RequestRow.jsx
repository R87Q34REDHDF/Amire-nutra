'use client';

import { useState } from 'react';
import { ChevronDown, Mail, Trash2 } from 'lucide-react';
import { sales } from '@/data/site';
import { fieldClass } from './AccountShell';

export const statuses = {
  orders: { pending: 'Pending review', processing: 'In progress', completed: 'Completed', cancelled: 'Cancelled' },
  queries: { new: 'New', 'in-progress': 'In progress', resolved: 'Resolved' },
};

function textOf(value) {
  return typeof value === 'string' || typeof value === 'number' ? String(value) : '';
}

export function recordTitle(row) {
  return textOf(row.details?.brandName) || textOf(row.brandName) || row.company || row.customerName || row.name || row.productType;
}

function dateOf(value) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? '' : date.toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
  });
}

function StatusEditor({ row, collection, busy, onSave }) {
  const [confirm, setConfirm] = useState(false);
  const [selection, setSelection] = useState(row.status);
  const [error, setError] = useState('');

  async function apply(status) {
    setError('');
    try {
      await onSave(row._id, status);
    } catch {
      setError('The change could not be confirmed. Refresh to check the latest status.');
    }
  }

  return (
    <div className="mt-5 border-t border-[var(--line)] pt-5">
      {confirm ? (
        <div className="rounded-xl bg-red-50 p-4 text-red-950">
          <p role="alert" className="mb-3 font-semibold">Permanently delete the request for {recordTitle(row)}? This cannot be undone.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" disabled={busy} className="rounded-xl bg-white px-4 py-3 font-semibold" onClick={() => setConfirm(false)}>
              Keep request
            </button>
            <button type="button" disabled={busy} className="rounded-xl bg-red-800 px-4 py-3 font-semibold text-white" onClick={() => apply(null)}>
              Delete permanently
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-end gap-4">
          <label className="grid w-full min-w-0 gap-2 text-sm font-bold sm:w-auto">Update status
            <select className={fieldClass} disabled={busy} value={selection} onChange={(e) => setSelection(e.target.value)}>
              {Object.entries(statuses[collection]).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
            </select>
          </label>
          <button disabled={busy || selection === row.status} className="an-btn disabled:opacity-50" onClick={() => apply(selection)}>
            Save status
          </button>
          {collection === 'orders' && (
            <button disabled={busy} className="inline-flex min-h-12 items-center gap-2 font-bold text-red-800 sm:ml-auto"
              onClick={() => setConfirm(true)}><Trash2 size={16} aria-hidden="true" /> Delete request</button>
          )}
        </div>
      )}
      {error && <p role="alert" className="mt-3 text-red-900">{error}</p>}
    </div>
  );
}

export default function RequestRow({ row, collection, busy, onSave }) {
  const details = row.details || {};
  const isQuery = collection === 'queries';
  const quantity = textOf(details.quantityTier) || (row.quantity ? row.quantity.toLocaleString('en-IN') + ' units' : '');
  const estimate = row.totalPrice > 0
    ? row.totalPrice.toLocaleString('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 })
    : '';
  const caption = isQuery ? [row.name, row.service || 'General enquiry'].filter(Boolean).join(' · ') : [row.productType, quantity].filter(Boolean).join(' · ');
  const info = [
    ['Reference ID', row._id],
    ['Contact', row.customerName || row.name],
    ['Email', row.email],
    ['Phone', details.phone || row.phone],
    ['Company', row.company],
    ['Product', row.productType],
    ['Quantity', quantity],
    ['Packaging', row.packaging],
    ['Formula', row.formula],
    ['Estimated value', estimate],
    ['Logo file', details.logoFileName || row.logoFileName],
  ];
  const notes = textOf(isQuery ? row.message : details.specialNotes || row.specialNotes);
  const colour = ['completed', 'resolved'].includes(row.status) ? 'bg-emerald-50 text-emerald-900'
    : row.status === 'cancelled' ? 'bg-gray-100 text-gray-800'
    : ['new', 'pending'].includes(row.status) ? 'bg-orange-50 text-orange-900' : 'bg-purple-50 text-purple-900';

  return (
    <details className="group border-b border-[var(--line)] last:border-b-0">
      <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-5 sm:grid-cols-[minmax(0,1fr)_120px_130px_auto] [&::-webkit-details-marker]:hidden">
        <span className="min-w-0">
          <span className="block text-lg font-bold [overflow-wrap:anywhere]">{recordTitle(row)}</span>
          <span className="mt-1 block text-sm text-[var(--muted)]">{caption}</span>
        </span>
        <span className="text-sm text-[var(--muted)] max-sm:col-span-2">{dateOf(row.createdAt)}</span>
        <span className={'w-fit rounded-lg px-3 py-2 text-xs font-bold ' + colour}>{statuses[collection][row.status] || 'Unspecified'}</span>
        <ChevronDown aria-hidden="true" size={20} className="text-[var(--plum)] group-open:rotate-180 max-sm:col-start-2 max-sm:row-start-1" />
      </summary>
      <div className="mb-5 rounded-xl bg-[var(--mist)] p-4 sm:p-6">
        <dl className="grid gap-5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {info.filter(([, value]) => textOf(value)).map(([key, value]) => (
            <div key={key}>
              <dt className="text-[var(--muted)]">{key}</dt>
              <dd className="mt-1 font-bold">{textOf(value)}</dd>
            </div>
          ))}
          {notes && <div className="col-span-full">
            <dt className="text-[var(--muted)]">{isQuery ? 'Message' : 'Notes'}</dt>
            <dd className="mt-1 whitespace-pre-wrap leading-6">{notes}</dd>
          </div>}
        </dl>
        {onSave ? (
          <>
            {row.email && <a className="an-link mt-4 min-h-11" href={'mailto:' + encodeURIComponent(row.email).replace('%40','@')}>
              <Mail size={16} aria-hidden="true" /> Email contact
            </a>}
            <StatusEditor row={row} collection={collection} onSave={onSave} busy={busy} />
          </>
        ) : (
          <a className="an-link mt-4 min-h-11" href={'mailto:' + sales.email + '?subject=' + encodeURIComponent('Invoice enquiry for request ' + row._id)}>
            <Mail size={16} aria-hidden="true" /> Ask about an invoice
          </a>
        )}
      </div>
    </details>
  );
}
