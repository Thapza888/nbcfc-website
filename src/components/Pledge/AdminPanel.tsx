'use client';

// AdminPanel — table-driven ledger + received-figure updater + wipe button.
//
// Capacity:
//   • Read pledges with optional search + filter (active/deleted/all).
//   • Sort newest-first; export CSV.
//   • Edit a row inline (drawer-free, in place).
//   • Soft-delete a row.
//   • Wipe all active pledges behind a typed "WIPE" confirmation.
//
// Every action re-renders and re-fetches so totals stay in lockstep.

import React, { useCallback, useEffect, useState } from 'react';
import { DEFAULT_GOAL_CENTS, formatRand } from '../../lib/pledge/format';
import styles from './AdminPanel.module.css';

type PledgeRow = {
  id: string;
  firstName: string;
  surname: string;
  email: string;
  monthlyCents: number;
  /** 3, 6 or 12; null on pledges taken before the term existed. */
  months: number | null;
  totalCents: number;
  deletedAt: string | null;
  createdAt: string;
};

type CampaignSettings = {
  goalCents: number;
  receivedCents: number;
  /** Pledges the office holds outside this system; added to the form's sum. */
  pledgedBaselineCents: number;
  receivedUpdatedAt: string | null;
  receivedUpdatedBy: string | null;
  pledgeHeading: string;
  pledgeBody: string;
  pledgeHeroImageUrl: string | null;
};

type Props = {
  adminEmail: string;
};

const EMPTY_SETTINGS: CampaignSettings = {
  goalCents: DEFAULT_GOAL_CENTS,
  receivedCents: 0,
  pledgedBaselineCents: 0,
  receivedUpdatedAt: null,
  receivedUpdatedBy: null,
  pledgeHeading: 'Pledge towards the new NBCFC campus',
  pledgeBody: '',
  pledgeHeroImageUrl: null,
};

function fmtDate(iso: string | null) {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleDateString('en-ZA', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default function AdminPanel({ adminEmail }: Props) {
  const [rows, setRows] = useState<PledgeRow[]>([]);
  const [filter, setFilter] = useState<'all' | 'active' | 'deleted'>('active');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState<CampaignSettings>(EMPTY_SETTINGS);
  const [editing, setEditing] = useState<PledgeRow | null>(null);
  const [wipeText, setWipeText] = useState('');
  const [wipeBusy, setWipeBusy] = useState(false);

  const loadRows = useCallback(async () => {
    setLoading(true);
    try {
      const url = new URL('/api/admin/pledge', window.location.origin);
      url.searchParams.set('filter', filter);
      if (search.trim()) url.searchParams.set('q', search.trim());
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error('list failed');
      const data = await res.json() as { rows: PledgeRow[] };
      setRows(data.rows);
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  const loadSettings = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/campaign', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json() as { settings: CampaignSettings };
      setSettings(data.settings);
    } catch {/* noop */}
  }, []);

  useEffect(() => { loadRows(); }, [loadRows]);
  useEffect(() => { loadSettings(); }, [loadSettings]);

  const onSaveSettings = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const fd = new FormData(form);
    const payload = {
      goalCents: Math.round(Number(fd.get('goalRands') || 0) * 100),
      // Received is the one figure finance reports to the cent, so it is entered
      // with decimals and rounded to whole cents — `445290.16 * 100` is
      // 44529016.00000001 in binary floating point, and a plain truncation
      // would store a cent less than the office typed.
      receivedCents: Math.round(Number(fd.get('receivedRands') || 0) * 100),
      pledgedBaselineCents: Math.round(Number(fd.get('pledgedBaselineRands') || 0) * 100),
      pledgeHeading: String(fd.get('pledgeHeading') ?? ''),
      pledgeBody: String(fd.get('pledgeBody') ?? ''),
      pledgeHeroImageUrl: String(fd.get('pledgeHeroImageUrl') ?? ''),
    };
    try {
      const res = await fetch('/api/admin/campaign', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json() as { settings?: CampaignSettings };
      if (data.settings) setSettings(data.settings);
    } catch {/* noop */}
  };

  const onSaveEdit = async () => {
    if (!editing) return;
    const fd = new FormData(document.getElementById('admin-row-form') as HTMLFormElement);
    const patch: Record<string, unknown> = {};
    const total = Number(fd.get('totalRands') ?? '');
    if (Number.isFinite(total) && total >= 0) patch.totalCents = Math.trunc(total * 100);
    const monthly = Number(fd.get('monthlyRands') ?? '');
    if (Number.isFinite(monthly) && monthly >= 0) patch.monthlyCents = Math.trunc(monthly * 100);
    patch.firstName = String(fd.get('firstName') ?? '').trim().slice(0, 80);
    patch.surname = String(fd.get('surname') ?? '').trim().slice(0, 80);
    patch.email = String(fd.get('email') ?? '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(patch.email)) || String(patch.email).length > 254) {
      alert('Email looks invalid.');
      return;
    }
    if (!patch.firstName || !patch.surname) {
      alert('Name fields required.');
      return;
    }
    try {
      const res = await fetch(`/api/admin/pledge/${editing.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch),
      });
      if (!res.ok) throw new Error('patch failed');
      setEditing(null);
      await loadRows();
    } catch {
      alert('Save failed.');
    }
  };

  const onDelete = async (id: string) => {
    if (!confirm('Soft-delete this pledge? It will be excluded from totals, but stays in the database.')) return;
    try {
      const res = await fetch(`/api/admin/pledge/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('delete failed');
      await loadRows();
    } catch {
      alert('Delete failed.');
    }
  };

  const onWipe = async () => {
    if (wipeText !== 'WIPE') return;
    if (!confirm('Soft-delete ALL active pledges? This is the action before launch.')) return;
    setWipeBusy(true);
    try {
      const res = await fetch('/api/admin/pledge/wipe-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirm: 'WIPE' }),
      });
      if (!res.ok) throw new Error('wipe failed');
      setWipeText('');
      await loadRows();
    } catch {
      alert('Wipe failed.');
    } finally {
      setWipeBusy(false);
    }
  };

  return (
    <div className={styles.panel}>
      <header className={styles.head}>
        <h1 className={styles.title}>New Building Project — admin</h1>
        <div className={styles.headRight}>
          <span className={styles.signedInAs}>Signed in as <strong>{adminEmail}</strong></span>
          <a className={styles.adminLink} href="/admin/surveys">First Visit Survey</a>
          <a className={styles.adminLink} href="/admin/surveys/kids-church">Kids Church Survey</a>
          <a className={styles.adminLink} href="/admin/status">Website health</a>
          <form action="/api/admin/auth/signout" method="POST" onSubmit={async (e) => { e.preventDefault(); await fetch('/api/admin/auth/signout', { method: 'POST' }); window.location.href = '/admin/login'; }}>
            <button type="submit" className={styles.signOut}>Sign out</button>
          </form>
        </div>
      </header>

      <section className={styles.section} aria-labelledby="campaign-heading">
        <h2 id="campaign-heading" className={styles.sectionTitle}>Campaign barometer settings</h2>
        <form className={styles.settingsForm} onSubmit={onSaveSettings}>
          <div className={styles.row2}>
            <label className={styles.field}>
              <span>Goal (R)</span>
              <input
                type="number"
                name="goalRands"
                defaultValue={Math.round(settings.goalCents / 100)}
                required
                min={0}
              />
            </label>
            <label className={styles.field}>
              <span>Received to date (R)</span>
              <input
                type="number"
                name="receivedRands"
                step="0.01"
                defaultValue={settings.receivedCents / 100}
                min={0}
              />
            </label>
            <label className={styles.field}>
              <span>Pledged outside this system (R)</span>
              <input
                type="number"
                name="pledgedBaselineRands"
                defaultValue={Math.round(settings.pledgedBaselineCents / 100)}
                min={0}
              />
              <small>Added to the pledges entered on the form. It does not replace them.</small>
            </label>
          </div>
          <label className={styles.field}>
            <span>Section heading</span>
            <input
              type="text"
              name="pledgeHeading"
              defaultValue={settings.pledgeHeading}
              maxLength={200}
            />
          </label>
          <label className={styles.field}>
            <span>Section body</span>
            <textarea
              name="pledgeBody"
              defaultValue={settings.pledgeBody}
              maxLength={800}
              rows={3}
            />
          </label>
          <label className={styles.field}>
            <span>Hero image URL (optional)</span>
            <input
              type="url"
              name="pledgeHeroImageUrl"
              defaultValue={settings.pledgeHeroImageUrl ?? ''}
              placeholder="https://res.cloudinary.com/…/render.jpg"
            />
          </label>
          <div className={styles.rowFoot}>
            <span className={styles.lastSaved}>
              Last updated: {fmtDate(settings.receivedUpdatedAt)}
              {settings.receivedUpdatedBy && <span> · by {settings.receivedUpdatedBy}</span>}
            </span>
            <button type="submit" className={styles.primaryBtn}>Save</button>
          </div>
        </form>
      </section>

      <section className={styles.section} aria-labelledby="pledges-heading">
        <h2 id="pledges-heading" className={styles.sectionTitle}>Pledges ledger</h2>

        <div className={styles.tableControls}>
          <div className={styles.filterGroup} role="tablist" aria-label="Filter">
            {(['active', 'all', 'deleted'] as const).map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={filter === k}
                className={`${styles.filterBtn} ${filter === k ? styles.filterBtnActive : ''}`}
                onClick={() => setFilter(k)}
              >
                {k.charAt(0).toUpperCase() + k.slice(1)}
              </button>
            ))}
          </div>
          <div className={styles.search}>
            <input
              type="search"
              placeholder="Search name or email"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search pledges"
            />
          </div>
          <a className={styles.csvBtn} href={`/api/admin/pledge?format=csv&filter=${filter}`} download>
            Export CSV
          </a>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption className={styles.caption}>Pledges</caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">First name</th>
                <th scope="col">Surname</th>
                <th scope="col">Email</th>
                <th scope="col" className={styles.numCol}>Monthly (R)</th>
                <th scope="col" className={styles.numCol}>Term</th>
                <th scope="col" className={styles.numCol}>Total (R)</th>
                <th scope="col">Status</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={9} className={styles.empty}>Loading…</td></tr>
              ) : rows.length === 0 ? (
                <tr><td colSpan={9} className={styles.empty}>No pledges match the filter.</td></tr>
              ) : rows.map((r) => (
                <tr key={r.id} className={r.deletedAt ? styles.deleted : ''}>
                  <td>{new Date(r.createdAt).toLocaleDateString('en-ZA')}</td>
                  <td>{r.firstName}</td>
                  <td>{r.surname}</td>
                  <td>{r.email}</td>
                  <td className={styles.numCol}>{formatRand(r.monthlyCents)}</td>
                  <td className={styles.numCol}>{r.months ? `${r.months} mo` : '—'}</td>
                  <td className={styles.numCol}><strong>{formatRand(r.totalCents)}</strong></td>
                  <td>{r.deletedAt ? <span className={styles.badgeRed}>Deleted</span> : <span className={styles.badgeGreen}>Active</span>}</td>
                  <td>
                    {!r.deletedAt && (
                      <>
                        <button type="button" className={styles.linkBtn} onClick={() => setEditing(r)}>Edit</button>
                        <button type="button" className={styles.linkBtn} onClick={() => onDelete(r.id)}>Delete</button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {editing && (
        <div className={styles.editOverlay} role="dialog" aria-modal="true" aria-labelledby="edit-title">
          <div className={styles.editBox}>
            <button type="button" className={styles.editClose} onClick={() => setEditing(null)} aria-label="Close edit">×</button>
            <h3 id="edit-title" className={styles.editTitle}>Edit pledge</h3>
            <form id="admin-row-form" className={styles.editForm} onSubmit={(e) => { e.preventDefault(); onSaveEdit(); }}>
              <div className={styles.row2}>
                <label className={styles.field}>
                  <span>First name</span>
                  <input type="text" name="firstName" defaultValue={editing.firstName} required maxLength={80} />
                </label>
                <label className={styles.field}>
                  <span>Surname</span>
                  <input type="text" name="surname" defaultValue={editing.surname} required maxLength={80} />
                </label>
              </div>
              <label className={styles.field}>
                <span>Email</span>
                <input type="email" name="email" defaultValue={editing.email} required maxLength={254} />
              </label>
              <div className={styles.row2}>
                <label className={styles.field}>
                  <span>Monthly (R)</span>
                  <input type="number" name="monthlyRands" defaultValue={Math.round(editing.monthlyCents / 100)} min={0} />
                </label>
                <label className={styles.field}>
                  <span>Total (R)</span>
                  <input type="number" name="totalRands" defaultValue={Math.round(editing.totalCents / 100)} min={0} />
                </label>
              </div>
              <div className={styles.editFoot}>
                <button type="button" className={styles.secondaryBtn} onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className={styles.primaryBtn}>Save</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <section className={`${styles.section} ${styles.danger}`} aria-labelledby="wipe-heading">
        <h2 id="wipe-heading" className={styles.sectionTitle}>Pre-launch wipe</h2>
        <p className={styles.dangerText}>
          Type <strong>WIPE</strong> to soft-delete every active pledge. The barometer drops to R0. This is the action you run on the Saturday before launch.
        </p>
        <div className={styles.dangerRow}>
          <input
            type="text"
            value={wipeText}
            onChange={(e) => setWipeText(e.target.value)}
            placeholder='Type "WIPE" to confirm'
            aria-label="Type WIPE"
          />
          <button
            type="button"
            className={styles.dangerBtn}
            onClick={onWipe}
            disabled={wipeText !== 'WIPE' || wipeBusy}
            aria-disabled={wipeText !== 'WIPE' || wipeBusy}
          >
            {wipeBusy ? 'Wiping…' : 'Wipe all active pledges'}
          </button>
        </div>
      </section>
    </div>
  );
}
