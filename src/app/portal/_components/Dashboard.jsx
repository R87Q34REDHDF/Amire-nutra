'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowUpRight, Plus, RefreshCw } from 'lucide-react';
import { logout } from '@/store/authSlice';
import API from '@/services/api';
import AccountShell, { dashboardFor, fieldClass } from './AccountShell';
import RequestRow, { statuses, recordTitle } from './RequestRow';

export default function Dashboard({ admin = false }) {
  const { user, hydrated } = useSelector((state) => state.auth);
  const router = useRouter();
  const expectedRole = admin ? 'admin' : 'client';
  const allowed = hydrated && user?.token && user.role === expectedRole;

  useEffect(() => {
    if (hydrated && !allowed) router.replace(dashboardFor(user?.token ? user.role : null));
  }, [allowed, hydrated, router, user]);

  if (!allowed) return <p className="an-wrap py-20" role="status">Checking your account…</p>;
  return (
    <AccountShell user={user}>
      <Records key={user._id} admin={admin} />
    </AccountShell>
  );
}

function Records({ admin }) {
  const dispatch = useDispatch();
  const [collection, setCollection] = useState('orders');
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  const [filter, setFilter] = useState('');
  const [term, setTerm] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const isQuery = collection === 'queries';

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal, timeout: 20000 };
    async function loadRecords() {
      try {
        const [orders, queries] = await Promise.all([
          API.get(admin ? '/orders' : '/orders/my-orders', options),
          admin ? API.get('/queries', options) : null,
        ]);
        if (!Array.isArray(orders.data) || (admin && !Array.isArray(queries.data))) throw new Error();
        if (!controller.signal.aborted) setItems({ orders: orders.data, queries: queries?.data ?? [] });
      } catch (err) {
        if (controller.signal.aborted) return;
        if ([401, 403].includes(err.response?.status)) dispatch(logout());
        else setError('We could not load your requests. Please refresh to try again.');
      }
    }
    loadRecords();
    return () => controller.abort();
  }, [admin, dispatch, revision]);

  function refresh() {
    setItems(null);
    setError('');
    setNotice('');
    setRevision((value) => value + 1);
  }

  function choose(tab, status = '') {
    setTerm('');
    setFilter(status);
    setNotice('');
    setCollection(tab);
  }

  async function save(id, status) {
    setBusy(true);
    setNotice('');
    try {
      const path = '/' + collection + '/' + encodeURIComponent(id);
      if (status) await API.put(path, { status }, { timeout: 20000 });
      else await API.delete(path, { timeout: 20000 });
      setItems((previous) => ({
        ...previous,
        [collection]: status
          ? previous[collection].map((row) => row._id === id ? { ...row, status } : row)
          : previous[collection].filter((row) => row._id !== id),
      }));
      setNotice(status ? 'Status updated.' : 'Request deleted.');
    } catch (err) {
      if ([401, 403].includes(err.response?.status)) dispatch(logout());
      else throw err;
    } finally {
      setBusy(false);
    }
  }

  const orders = items?.orders ?? [];
  const queries = items?.queries ?? [];
  const active = orders.filter((row) => ['pending', 'processing'].includes(row.status)).length;
  const completed = orders.filter((row) => row.status === 'completed').length;
  const estimates = orders.filter((row) => row.status !== 'cancelled' && Number.isFinite(row.totalPrice) && row.totalPrice > 0);
  const total = estimates.reduce((sum, row) => sum + row.totalPrice, 0);
  const cards = [
    ['All requests', orders.length, 'orders', ''],
    ['Pending review', orders.filter((row) => row.status === 'pending').length, 'orders', 'pending'],
    ['Completed', completed, 'orders', 'completed'],
    ['New enquiries', queries.filter((row) => row.status === 'new').length, 'queries', 'new'],
  ];
  const search = term.trim().toLowerCase();
  const rows = (items?.[collection] ?? []).filter((row) => (
    (!filter || row.status === filter) &&
    [recordTitle(row), row._id, row.customerName, row.productType, row.name, row.email, row.company,
      row.phone, row.details?.phone, row.message, row.service].join(' ').toLowerCase().includes(search)
  ));

  return (
    <div className="an-wrap py-9 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="an-kicker">{admin ? 'Staff workspace' : 'Partner portal'}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">{admin ? 'Team dashboard' : 'My requests'}</h1>
          {!admin && items && <p className="mt-3 text-[var(--muted)]">{active} active · {completed} completed</p>}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" onClick={refresh} disabled={busy || (!items && !error)} className="an-link min-h-11 disabled:opacity-60">
            <RefreshCw size={17} aria-hidden="true" /> Refresh
          </button>
          {!admin && <Link href="/customize" className="an-btn"><Plus size={17} aria-hidden="true" /> New request</Link>}
        </div>
      </div>
      {error && <p className="an-card p-6 text-red-900" role="alert">{error}</p>}
      {!items && !error && <p className="an-card p-6" role="status">Loading your requests…</p>}
      {items && (
        <>
          {admin && (
            <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
              {cards.map(([label, count, tab, status]) => (
                <button key={label} disabled={busy} onClick={() => choose(tab, status)}
                  className="an-card group flex min-w-0 flex-col justify-between gap-4 p-4 text-left hover:ring-1 hover:ring-[var(--plum)] sm:p-6">
                  <span className="text-sm font-bold text-[var(--muted)]">{label}</span>
                  <span className="flex w-full items-end justify-between text-3xl font-extrabold tabular-nums text-[var(--plum)]">
                    {count}<ArrowUpRight size={20} className="text-[var(--orange)]" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          )}
          {admin && orders.length > 0 && <ProductMix orders={orders} />}
          {total > 0 && <p className="mb-6 text-[var(--muted)]">
            Estimate for {estimates.length} priced {estimates.length === 1 ? 'request' : 'requests'} excluding cancellations
            {' '}<strong className="text-[var(--ink)]">{total.toLocaleString('en-IN', { style: 'currency', currency: 'INR' })}</strong>
          </p>}
          <section className="an-card min-w-0 p-4 sm:p-7" aria-label="Records">
            <div className="flex flex-wrap items-end justify-between gap-5">
              {admin ? (
                <div role="group" aria-label="View" className="flex flex-wrap gap-2">
                  {['orders', 'queries'].map((tab) => (
                    <button key={tab} disabled={busy} aria-pressed={tab === collection}
                      className="min-h-11 rounded-xl border border-[var(--line)] px-3 text-sm font-bold aria-pressed:bg-[var(--plum)] aria-pressed:text-white sm:px-5"
                      onClick={() => choose(tab)}>{tab === 'orders' ? 'Requests' : 'Enquiries'}</button>
                  ))}
                </div>
              ) : <h2 className="text-xl font-bold">Project history</h2>}
              <div className="grid w-full min-w-0 gap-3 sm:max-w-lg sm:grid-cols-[1.4fr_1fr]">
                <label className="grid min-w-0 gap-2 text-sm font-bold">Search
                  <input type="search" className={fieldClass} value={term} disabled={busy}
                    placeholder={isQuery ? 'Name or message' : 'Brand or product'} onChange={(e) => setTerm(e.target.value)} />
                </label>
                <label className="grid min-w-0 gap-2 text-sm font-bold">Status
                  <select className={fieldClass} value={filter} disabled={busy} onChange={(e) => setFilter(e.target.value)}>
                    <option value="">All statuses</option>
                    {Object.entries(statuses[collection]).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </label>
              </div>
            </div>
            <div className="mt-5 flex flex-wrap justify-between gap-2 border-b border-[var(--line)] pb-3 text-sm text-[var(--muted)]" role="status">
              <span>{rows.length} {rows.length === 1 ? 'result' : 'results'}</span>
              <span className="font-bold text-emerald-800">{notice}</span>
            </div>
            {rows.map((row) => <RequestRow key={row._id} row={row} collection={collection} busy={busy} onSave={admin ? save : null} />)}
            {!rows.length && (
              <div className="py-12 text-center">
                {term || filter ? (
                  <><p>No results match these filters.</p><button className="an-link mt-3 min-h-11" onClick={() => choose(collection)}>Clear filters</button></>
                ) : (
                  <><p className="text-lg font-bold">{isQuery ? 'No enquiries yet' : 'No requests yet'}</p>
                    {!admin && <p className="mt-2 text-[var(--muted)]">Use New request to send your first manufacturing brief.</p>}</>
                )}
              </div>
            )}
          </section>
        </>
      )}
      {!admin && <aside className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[var(--plum)] p-6 text-white sm:p-8">
        <div>
          <h2 className="text-xl font-bold text-white">Need help with a request?</h2>
          <p className="mt-2 text-white/90">Include the request ID when asking about a quote, delivery or invoice.</p>
        </div>
        <Link href="/contact" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-5 font-bold text-[var(--plum)]">
          Contact our team <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </aside>}
    </div>
  );
}

function ProductMix({ orders }) {
  const groups = new Map();
  for (const row of orders) {
    const key = row.productType || 'Other';
    groups.set(key, (groups.get(key) || 0) + 1);
  }
  const top = [...groups].sort((a, b) => b[1] - a[1]).slice(0, 5);
  return (
    <details className="an-card mb-6 px-5 sm:px-7">
      <summary className="py-4 font-bold">Most requested products</summary>
      <ul className="grid gap-x-10 gap-y-5 pb-6 sm:grid-cols-2">
        {top.map(([name, count]) => (
          <li key={name}>
            <p className="mb-2 flex justify-between gap-3 text-sm font-semibold">
              <span>{name}</span><span className="shrink-0">{count} of {orders.length}</span>
            </p>
            <div className="h-2 rounded bg-[var(--mist)]" aria-hidden="true">
              <div className="h-full rounded bg-[var(--plum)]" style={{ width: (100 * count / orders.length) + '%' }} />
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}
