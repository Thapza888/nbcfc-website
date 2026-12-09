'use client';

// Website Health Console — the client surface.
//
// One job: press "Check everything", watch every link resolve, click any row
// to open the real page. Read-only viewers get the same screen minus the admin
// controls; the shared token in the URL is what authorises their requests.
//
// Colour is never the only signal. Every status carries a word (OK, Broken,
// Protected) so the table survives colour-blindness and grayscale printing.

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { CheckResult, StatusPayload } from '../../lib/status/types';
import styles from './StatusConsole.module.css';

type Mode = 'admin' | 'view';

type Props = {
  mode: Mode;
  token?: string;
  shareUrl?: string | null;
};

type Filter = 'all' | 'problems' | 'slow';

const OUTCOME_LABEL: Record<CheckResult['outcome'], string> = {
  ok: 'OK',
  redirect: 'Redirect',
  protected: 'Protected',
  broken: 'Broken',
  error: 'No response',
};

function outcomeClass(outcome: CheckResult['outcome']): string {
  switch (outcome) {
    case 'ok':
      return styles.dotOk;
    case 'redirect':
      return styles.dotRedirect;
    case 'protected':
      return styles.dotProtected;
    case 'broken':
    case 'error':
      return styles.dotBroken;
    default:
      return styles.dotOk;
  }
}

function wordClass(outcome: CheckResult['outcome']): string {
  switch (outcome) {
    case 'ok':
      return styles.wordOk;
    case 'redirect':
      return styles.wordRedirect;
    case 'protected':
      return styles.wordProtected;
    case 'broken':
    case 'error':
      return styles.wordBroken;
    default:
      return styles.wordOk;
  }
}

function displayTarget(url: string, origin: string): string {
  if (url.startsWith(origin)) return url.slice(origin.length) || '/';
  try {
    const u = new URL(url);
    return `${u.host}${u.pathname}`;
  } catch {
    return url;
  }
}

function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('en-ZA', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Johannesburg',
    });
  } catch {
    return iso;
  }
}

function csvEscape(value: string): string {
  return `"${value.replace(/"/g, '""')}"`;
}

// Stable reference so memos below do not see a new array every render while
// the first check is still in flight.
const NO_RESULTS: CheckResult[] = [];

export default function StatusConsole({ mode, token, shareUrl }: Props) {
  const [data, setData] = useState<StatusPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [copied, setCopied] = useState(false);

  const load = useCallback(
    async (fresh: boolean) => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        if (mode === 'view' && token) params.set('key', token);
        if (fresh && mode === 'admin') params.set('fresh', '1');
        const qs = params.toString();
        const res = await fetch(`/api/status${qs ? `?${qs}` : ''}`, {
          headers: mode === 'view' && token ? { 'x-status-token': token } : undefined,
          cache: 'no-store',
        });
        if (!res.ok) {
          setError(
            res.status === 401
              ? 'This link is no longer valid. Ask for a fresh one.'
              : res.status === 429
                ? 'Too many checks just now. Try again in a minute.'
                : 'The check could not run. Try again shortly.'
          );
          setData(null);
          return;
        }
        setData((await res.json()) as StatusPayload);
      } catch {
        setError('The check could not run. Check your connection and try again.');
        setData(null);
      } finally {
        setLoading(false);
      }
    },
    [mode, token]
  );

  useEffect(() => {
    void load(false);
  }, [load]);

  const results = data?.results ?? NO_RESULTS;
  const origin = data?.origin ?? 'https://www.nbcfc.co.za';
  const summary = data?.summary;

  const problems = useMemo(() => results.filter((r) => !r.ok), [results]);

  const matchesFilter = useCallback(
    (r: CheckResult) => {
      if (filter === 'problems') return !r.ok;
      if (filter === 'slow') return r.ms > 3500;
      return true;
    },
    [filter]
  );

  const downloadCsv = useCallback(() => {
    if (!data) return;
    const header = ['Group', 'Name', 'URL', 'Status', 'Result', 'Time (ms)', 'Note'];
    const rows = results.map((r) =>
      [
        csvEscape(r.groupLabel),
        csvEscape(r.label),
        csvEscape(r.url),
        csvEscape(r.status === null ? '' : String(r.status)),
        csvEscape(OUTCOME_LABEL[r.outcome]),
        csvEscape(String(r.ms)),
        csvEscape(r.note || ''),
      ].join(',')
    );
    const blob = new Blob([`${header.join(',')}\n${rows.join('\n')}\n`], {
      type: 'text/csv;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nbcfc-link-check-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [data, results]);

  const copyShare = useCallback(async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [shareUrl]);

  const brokenCount = summary ? summary.broken + summary.errors : 0;

  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            {mode === 'admin' ? 'Admin · Website health' : 'Website health · read-only'}
          </p>
          <h1 className={styles.title}>Is every link alive?</h1>
          <p className={styles.lede}>
            One sweep checks every page, redirect, download, form and giving link on{' '}
            <span className={styles.origin}>{origin}</span>. A row you can click opens the real
            thing in a new tab, so you can watch a link break and prove it fixed.
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              className={styles.primary}
              onClick={() => void load(true)}
              disabled={loading}
            >
              {loading ? 'Checking…' : 'Check everything'}
            </button>
            <button type="button" className={styles.ghost} onClick={downloadCsv} disabled={!data}>
              Download CSV
            </button>
            {mode === 'admin' && shareUrl && (
              <button type="button" className={styles.ghost} onClick={() => void copyShare()}>
                {copied ? 'Link copied' : 'Copy share link'}
              </button>
            )}
            {mode === 'admin' && (
              <a className={styles.ghostLink} href="/admin/pledge">
                Campaign ledger
              </a>
            )}
          </div>

          <p className={styles.stamp} aria-live="polite">
            {loading && !data
              ? 'Running the first check…'
              : data
                ? `Last checked ${formatTime(data.generatedAt)} · ${data.durationMs} ms`
                : ''}
          </p>
        </header>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        {summary && (
          <section className={styles.summary} aria-label="Summary" aria-busy={loading}>
            <Stat label="Links checked" value={summary.total} tone="neutral" />
            <Stat label="Broken" value={brokenCount} tone={brokenCount > 0 ? 'bad' : 'good'} />
            <Stat label="Protected" value={summary.protectedOk} tone="neutral" hint="Reachable but blocks bots" />
            <Stat label="Redirects" value={summary.redirects} tone="neutral" />
            <Stat label="Slow" value={summary.slow} tone={summary.slow > 0 ? 'warn' : 'neutral'} />
          </section>
        )}

        {problems.length > 0 && (
          <section className={styles.alertSection} aria-label="Needs attention">
            <h2 className={styles.sectionTitle}>
              Needs attention <span className={styles.countBadge}>{problems.length}</span>
            </h2>
            <p className={styles.sectionBlurb}>
              These did not return a healthy response. Open one to see it for yourself.
            </p>
            <ResultTable rows={problems} origin={origin} highlight />
          </section>
        )}

        {data && (
          <div className={styles.filters} role="group" aria-label="Filter results">
            {(['all', 'problems', 'slow'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? `All (${summary?.total ?? 0})` : f === 'problems' ? `Problems (${problems.length})` : `Slow (${summary?.slow ?? 0})`}
              </button>
            ))}
          </div>
        )}

        {data &&
          data.groups.map((group) => {
            const rows = data.results.filter((r) => r.group === group.id && matchesFilter(r));
            if (rows.length === 0) return null;
            const groupBroken = data.results.filter((r) => r.group === group.id && !r.ok).length;
            return (
              <section key={group.id} className={styles.group} aria-label={group.label}>
                <h2 className={styles.groupTitle}>
                  {group.label}
                  <span className={groupBroken > 0 ? styles.groupBad : styles.groupAll}>
                    {groupBroken > 0 ? `${groupBroken} broken` : 'all good'}
                  </span>
                </h2>
                <p className={styles.sectionBlurb}>{group.blurb}</p>
                <ResultTable rows={rows} origin={origin} />
              </section>
            );
          })}

        <footer className={styles.foot}>
          <p>
            The console checks a fixed list of links shipped with the site. It never fetches a URL
            typed by a visitor, so it cannot be used to reach anything else.
          </p>
        </footer>
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  tone,
  hint,
}: {
  label: string;
  value: number;
  tone: 'good' | 'bad' | 'warn' | 'neutral';
  hint?: string;
}) {
  return (
    <div className={`${styles.stat} ${styles[`stat_${tone}`]}`}>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
      {hint && <span className={styles.statHint}>{hint}</span>}
    </div>
  );
}

function ResultTable({ rows, origin, highlight = false }: { rows: CheckResult[]; origin: string; highlight?: boolean }) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Result</th>
            <th scope="col">Link</th>
            <th scope="col">Where</th>
            <th scope="col" className={styles.numCol}>
              Code
            </th>
            <th scope="col" className={styles.numCol}>
              Time
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <ExpectedRow key={r.id} r={r} origin={origin} highlight={highlight} />
          ))}
        </tbody>
      </table>
    </div>
  );
}

// One row. A non-2xx that the checker accepted as healthy — a POST-only
// endpoint answering a GET with 400/405, or a social platform's bot wall —
// is not a failure, so its code is muted and labelled rather than shown as a
// bare number a reader could mistake for an error.
function ExpectedRow({
  r,
  origin,
  highlight,
}: {
  r: CheckResult;
  origin: string;
  highlight: boolean;
}) {
  const expectedCode =
    r.status !== null &&
    r.status >= 400 &&
    r.outcome !== 'broken' &&
    r.outcome !== 'error';

  return (
    <tr className={highlight || !r.ok ? styles.rowProblem : undefined}>
      <td>
        <span className={styles.statusCell}>
          <span className={`${styles.dot} ${outcomeClass(r.outcome)}`} aria-hidden="true" />
          <span className={`${styles.statusWord} ${wordClass(r.outcome)}`}>{OUTCOME_LABEL[r.outcome]}</span>
        </span>
      </td>
      <td>
        <a
          className={styles.link}
          href={r.url}
          target="_blank"
          rel="noopener noreferrer"
          title={r.url}
        >
          {r.label}
        </a>
        {r.chain.length > 0 && r.ok && (
          <span className={styles.sub}> → {displayTarget(r.finalUrl, origin)}</span>
        )}
        {r.note && <span className={styles.note}>{r.note}</span>}
      </td>
      <td>
        <code className={styles.path} title={r.url}>
          {displayTarget(r.url, origin)}
        </code>
      </td>
      <td className={`${styles.numCol} ${styles.code}${expectedCode ? ` ${styles.codeExpected}` : ''}`}>
        {r.status === null ? '—' : r.status}
        {expectedCode && (
          <span className={styles.expected}>
            {r.outcome === 'protected' ? 'blocks bots' : 'expected'}
          </span>
        )}
      </td>
      <td className={`${styles.numCol} ${styles.ms}`}>{r.ms}</td>
    </tr>
  );
}
