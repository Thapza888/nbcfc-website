// Website Health Console — shared types.
//
// Kept in their own module so the client console component can import them
// without pulling in the server-only checker (which reaches the network and
// the sermon catalogue). `check.ts` imports these and re-exports them.

export type CheckOutcome = 'ok' | 'redirect' | 'broken' | 'protected' | 'error';

export type CheckResult = {
  id: string;
  label: string;
  group: string;
  groupLabel: string;
  kind: string;
  /** The URL a reader should open — the clickable link in the table. */
  url: string;
  /** What the checker actually requested. */
  requested: string;
  /** Final HTTP status, or null if the request never completed. */
  status: number | null;
  outcome: CheckOutcome;
  ok: boolean;
  /** Absolute URLs passed through on the way to the final one. */
  chain: string[];
  /** Where the chain ended. */
  finalUrl: string;
  ms: number;
  note?: string;
};

export type StatusGroupInfo = { id: string; label: string; blurb: string };

export type StatusSummary = {
  total: number;
  ok: number;
  redirects: number;
  protectedOk: number;
  broken: number;
  errors: number;
  slow: number;
};

export type StatusPayload = {
  generatedAt: string;
  origin: string;
  durationMs: number;
  summary: StatusSummary;
  groups: StatusGroupInfo[];
  results: CheckResult[];
};
