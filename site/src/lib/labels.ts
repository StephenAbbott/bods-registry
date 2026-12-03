// Words for the registry's closed lists. An unknown value falls back to itself, so a value
// added to scripts/validate.py shows as written until a label is added here.
import { REPO_URL, BRANCH } from './repo.mjs';

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');
export const url = (p: string) => `${BASE}${p.startsWith('/') ? p : `/${p}`}`;
export const editUrl = (repoPath: string) => `${REPO_URL}/edit/${BRANCH}/${repoPath}`;
export const fileUrl = (repoPath: string) => `${REPO_URL}/blob/${BRANCH}/${repoPath}`;

const words = (m: Record<string, string>) => (v: string) => m[v] ?? v;

export const learningStatus = words({
  observed: 'Observed',
  'needs-issue': 'Needs an issue',
  raised: 'Raised upstream',
  resolved: 'Resolved',
  declined: 'Declined',
});
export const learningStatusHelp = words({
  observed: 'Written up, not yet raised upstream.',
  'needs-issue': 'No upstream issue exists yet.',
  raised: 'Posted as a comment or issue on the standard.',
  resolved: 'The standard or its documentation has changed in response.',
  declined: 'Raised upstream and not taken forward.',
});
export const LEARNING_STATUS_ORDER = ['raised', 'needs-issue', 'observed', 'resolved', 'declined'];

export const area = words({
  schema: 'Schema',
  codelist: 'Codelist',
  guidance: 'Guidance',
  documentation: 'Documentation',
  tooling: 'Tooling',
  governance: 'Governance',
  serialisation: 'Serialisation',
});

export const implType = words({
  'national-register': 'National register',
  'register-software': 'Register software',
  'data-publisher': 'Data publisher',
  'data-republisher': 'Data republisher',
  'data-user': 'Data user',
  'standard-or-spec': 'Standard or specification',
  tool: 'Tool',
});
export const role = words({
  collect: 'Collects',
  store: 'Stores',
  publish: 'Publishes',
  republish: 'Republishes',
  consume: 'Consumes',
  reference: 'References',
});
export const implStatus = words({
  live: 'Live',
  pilot: 'Pilot',
  paused: 'Paused',
  planned: 'Planned',
  historic: 'Historic',
});
export const relationship = words({
  implementer: 'Written by the implementer',
  'third-party': 'Written by a third party',
});

const regions = new Intl.DisplayNames(['en-GB'], { type: 'region' });
export function jurisdiction(code: string): string {
  if (code.toLowerCase() === 'global') return 'Global';
  const [country, sub] = code.toUpperCase().split('-');
  try {
    const name = regions.of(country) ?? code;
    return sub ? `${name} (${code.toUpperCase()})` : name;
  } catch {
    return code;
  }
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function longDate(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})(?:-(\d{2}))?$/);
  if (!m) return iso;
  const month = MONTHS[Number(m[2]) - 1];
  return m[3] ? `${Number(m[3])} ${month} ${m[1]}` : `${month} ${m[1]}`;
}

/** "https://github.com/openownership/data-standard/issues/472" → "data-standard #472". */
export function issueLabel(href: string): string {
  const m = href.match(/github\.com\/[^/]+\/([^/]+)\/(?:issues|pull)\/(\d+)/);
  return m ? `${m[1]} #${m[2]}` : href.replace(/^https?:\/\//, '');
}

export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
