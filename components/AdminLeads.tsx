'use client';

import Image from 'next/image';
import { useState, type FormEvent } from 'react';

const statuses = ['new', 'contacted', 'qualified', 'closed'] as const;
type LeadStatus = (typeof statuses)[number];

type Lead = {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  propertyReference: string;
  message: string;
  status: LeadStatus;
  createdAt: string;
};

const apiBaseUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || '').replace(/\/$/, '');

const getMessage = async (response: Response) => {
  const result = (await response.json().catch(() => null)) as { message?: string } | null;
  return result?.message || 'Unable to complete the request.';
};

export default function AdminLeads() {
  const [credentials, setCredentials] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [busyId, setBusyId] = useState('');
  const [error, setError] = useState('');

  const signIn = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');

    const form = new FormData(event.currentTarget);
    const authorization = `Basic ${btoa(`${form.get('username')}:${form.get('password')}`)}`;

    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiries`, {
        headers: { Authorization: authorization },
        cache: 'no-store',
      });
      if (!response.ok) throw new Error(await getMessage(response));

      setLeads((await response.json()) as Lead[]);
      setCredentials(authorization);
      event.currentTarget.reset();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to sign in.');
    } finally {
      setIsLoading(false);
    }
  };

  const updateStatus = async (lead: Lead, status: LeadStatus) => {
    setBusyId(lead.id);
    setError('');

    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiries/${lead.id}`, {
        method: 'PATCH',
        headers: { Authorization: credentials, 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error(await getMessage(response));

      const updated = (await response.json()) as Lead;
      setLeads((current) => current.map((item) => item.id === lead.id ? updated : item));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to update the lead.');
    } finally {
      setBusyId('');
    }
  };

  const removeLead = async (lead: Lead) => {
    if (!window.confirm(`Delete the enquiry from ${lead.fullName}? This cannot be undone.`)) return;
    setBusyId(lead.id);
    setError('');

    try {
      const response = await fetch(`${apiBaseUrl}/api/enquiries/${lead.id}`, {
        method: 'DELETE',
        headers: { Authorization: credentials },
      });
      if (!response.ok) throw new Error(await getMessage(response));
      setLeads((current) => current.filter((item) => item.id !== lead.id));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to delete the lead.');
    } finally {
      setBusyId('');
    }
  };

  if (!credentials) {
    return (
      <main id="main-content" className="flex min-h-screen items-center justify-center bg-canvas px-5 py-12 text-ink">
        <div className="w-full max-w-md rounded-2xl border border-ink/10 bg-white p-6 shadow-elevated sm:p-8">
          <Image src="/assets/logos/logo-central-properties-stacked-full-color.png" alt="Central Properties" width={112} height={112} priority className="mx-auto h-auto w-28" />
          <p className="eyebrow mt-8">Private administration</p>
          <h1 className="mt-3 font-display text-4xl font-medium">Lead management</h1>
          <p className="mt-3 text-sm leading-6 text-ink/60">Sign in with the credentials configured on the API server.</p>

          <form onSubmit={signIn} className="mt-7 space-y-4">
            <label className="block text-sm font-semibold">
              Username
              <input name="username" autoComplete="username" required disabled={isLoading} className="mt-2 h-12 w-full rounded-xl border border-ink/15 px-4 outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10" />
            </label>
            <label className="block text-sm font-semibold">
              Password
              <input name="password" type="password" autoComplete="current-password" required disabled={isLoading} className="mt-2 h-12 w-full rounded-xl border border-ink/15 px-4 outline-none focus:border-bronze focus:ring-4 focus:ring-bronze/10" />
            </label>
            {error ? <p role="alert" className="rounded-xl border border-bronze/30 bg-canvas px-4 py-3 text-sm">{error}</p> : null}
            <button disabled={isLoading} className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-ink px-5 text-sm font-semibold text-white transition hover:bg-bronze hover:text-ink disabled:opacity-60">
              {isLoading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="min-h-screen bg-canvas px-5 py-10 text-ink sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-6 border-b border-ink/10 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Private administration</p>
            <h1 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Property enquiries</h1>
            <p className="mt-3 text-sm text-ink/60">{leads.length} lead{leads.length === 1 ? '' : 's'} in the latest 100 enquiries</p>
          </div>
          <button onClick={() => { setCredentials(''); setLeads([]); setError(''); }} className="min-h-11 rounded-full border border-ink/15 px-5 text-sm font-semibold transition hover:border-bronze hover:text-bronze">
            Sign out
          </button>
        </header>

        {error ? <p role="alert" className="mt-6 rounded-xl border border-bronze/30 bg-white px-4 py-3 text-sm">{error}</p> : null}

        {leads.length ? (
          <div className="mt-8 grid gap-5 lg:grid-cols-2" aria-busy={Boolean(busyId)}>
            {leads.map((lead) => (
              <article key={lead.id} className="rounded-2xl border border-ink/10 bg-white p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-bronze">{lead.propertyReference}</p>
                    <h2 className="mt-2 font-display text-2xl font-medium">{lead.fullName}</h2>
                    <p className="mt-2 text-xs text-ink/50">{new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(lead.createdAt))}</p>
                  </div>
                  <label className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55">
                    Status
                    <select value={lead.status} disabled={busyId === lead.id} onChange={(event) => void updateStatus(lead, event.target.value as LeadStatus)} className="mt-2 block h-11 rounded-xl border border-ink/15 bg-white px-3 text-sm normal-case tracking-normal text-ink outline-none focus:border-bronze">
                      {statuses.map((status) => <option key={status} value={status}>{status[0].toUpperCase() + status.slice(1)}</option>)}
                    </select>
                  </label>
                </div>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <a href={`tel:${lead.phone}`} className="font-semibold hover:text-bronze">{lead.phone}</a>
                  {lead.email ? <a href={`mailto:${lead.email}`} className="hover:text-bronze">{lead.email}</a> : <span className="text-ink/45">No email supplied</span>}
                </div>
                <p className="mt-5 whitespace-pre-line rounded-xl bg-canvas p-4 text-sm leading-6 text-ink/70">{lead.message}</p>
                <button disabled={busyId === lead.id} onClick={() => void removeLead(lead)} className="mt-5 min-h-11 text-sm font-semibold text-ink/55 transition hover:text-red-700 disabled:opacity-50">
                  Delete enquiry
                </button>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 flex min-h-72 items-center justify-center rounded-2xl border border-ink/10 bg-white px-6 text-center">
            <div>
              <p className="font-display text-3xl">No enquiries yet.</p>
              <p className="mt-3 text-sm text-ink/60">New property enquiries will appear here.</p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
