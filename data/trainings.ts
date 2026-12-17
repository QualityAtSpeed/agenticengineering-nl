import { formatTrainingDateRange } from '@/lib/format-date';

export type ModuleId =
  // 2-day · Day 1 — fundamentals: from concept to first tooling (10 modules)
  | 'agentic-engineering'
  | 'assignment-hobby-page'
  | 'context-architecture'
  | 'assignment-expand-website'
  | 'assignment-tone-of-voice'
  | 'out-of-the-loop'
  | 'intro-skills-rules'
  | 'assignment-create-skill'
  | 'using-mcp-servers'
  | 'plugins-caveman-superpowers'
  // 2-day · Day 2 — quality & advanced (10 modules)
  | 'failure-modes-ai-code'
  | 'local-llm'
  | 'subagents'
  | 'hooks-and-quality-gates'
  | 'build-first-feature'
  | 'building-a-pipeline'
  | 'persistent-memory'
  | 'openspec'
  | 'regression-and-governance'
  | 'capstone-ship-feature'
  // Advanced 1-day (5 modules)
  | 'team-rollout-playbook'
  | 'agent-harnessing'
  | 'governance-and-policy-gates'
  | 'observability-and-cost'
  | 'capstone-rollout-tabletop'
  // Legacy — retained for i18n + agenda fixtures, not in any current curriculum
  | 'agents-in-sdlc'
  | 'harnesses'
  | 'test-first-with-agents'
  | 'context-window-mechanics';

export type DeliveryFormat = 'inCompany' | 'publicCohort' | 'remote';

export type Module = { id: ModuleId; day?: 1 | 2 };

export type TrainingId =
  'basic' | 'advanced' | 'pilot' | 'discount-aug-26' | 'basic-nov-26' | 'basic-jan-27';

// Optional fixed schedule, in ISO 8601, for trainings that run on a known date.
// Used only for machine-readable structured data (schema.org CourseInstance) —
// the human-facing date still lives in the localized `name` string. Trainings
// without a fixed date (basic/advanced) omit this.
export type TrainingSchedule = {
  startDate: string;
  endDate: string;
  courseMode: string[];
};

// Optional early-bird: a discount that applies while `now < deadline` (ISO 8601,
// deadline exclusive). Enforced server-side in the checkout, not just shown.
export type EarlyBird = {
  discountPct: number;
  deadline: string;
};

export type Training = {
  id: TrainingId;
  durationDays: 1 | 2;
  priceEUR: number;
  modules: Module[];
  deliveryFormats: DeliveryFormat[];
  schedule?: TrainingSchedule;
  earlyBird?: EarlyBird;
  // When true, the card renders a sold-out state: dimmed content, a red
  // "sold out" badge/label, and a disabled booking button.
  soldOut?: boolean;
  // A dated cohort of an evergreen training (e.g. `basic`). Its detail page stays
  // reachable and bookable, but search engines are pointed at the evergreen page
  // (canonical), which lists the upcoming cohorts — so ranking builds up on one
  // URL instead of resetting with every new cohort.
  cohortOf?: TrainingId;
};

// The approved 2-day curriculum (Miro Day 1 / Day 2 frames). Shared verbatim by
// every 2-day offering — Basic and its dated cohorts (pilot, discount-aug-26,
// basic-nov-26, basic-jan-27) — so they can never drift apart. Day 1 = fundamentals, Day 2 = quality &
// advanced. Pure logistics frames (breaks, lunch, opening, recap, wrap-up) are
// omitted; times and presenters stay in the delivery plan, not the curriculum.
const twoDayCurriculum: Module[] = [
  { id: 'agentic-engineering', day: 1 },
  { id: 'assignment-hobby-page', day: 1 },
  { id: 'context-architecture', day: 1 },
  { id: 'assignment-expand-website', day: 1 },
  { id: 'assignment-tone-of-voice', day: 1 },
  { id: 'out-of-the-loop', day: 1 },
  { id: 'intro-skills-rules', day: 1 },
  { id: 'assignment-create-skill', day: 1 },
  { id: 'using-mcp-servers', day: 1 },
  { id: 'plugins-caveman-superpowers', day: 1 },
  { id: 'failure-modes-ai-code', day: 2 },
  { id: 'subagents', day: 2 },
  { id: 'hooks-and-quality-gates', day: 2 },
  { id: 'build-first-feature', day: 2 },
  { id: 'building-a-pipeline', day: 2 },
  { id: 'local-llm', day: 2 },
  { id: 'persistent-memory', day: 2 },
  { id: 'openspec', day: 2 },
  { id: 'regression-and-governance', day: 2 },
  { id: 'capstone-ship-feature', day: 2 },
];

export const trainings: Record<TrainingId, Training> = {
  pilot: {
    id: 'pilot',
    durationDays: 2,
    priceEUR: 349,
    schedule: { startDate: '2026-06-29', endDate: '2026-06-30', courseMode: ['online'] },
    modules: twoDayCurriculum,
    cohortOf: 'basic',
    deliveryFormats: ['inCompany', 'publicCohort', 'remote'],
    soldOut: true,
  },

  'discount-aug-26': {
    id: 'discount-aug-26',
    durationDays: 2,
    priceEUR: 999,
    schedule: {
      startDate: '2026-09-21',
      endDate: '2026-09-22',
      // Online-only cohort — badge + schema.org mogen geen in-person claimen (Pascal/Jorick, 22-09).
      courseMode: ['online'],
    },
    earlyBird: { discountPct: 30, deadline: '2026-09-15T00:00:00+02:00' },
    modules: twoDayCurriculum,
    cohortOf: 'basic',
    deliveryFormats: ['inCompany', 'publicCohort', 'remote'],
    // This cohort has run (21-22 September 2026); retired the same way as the
    // pilot — kept in the catalogue so its detail + booking routes still resolve.
    soldOut: true,
  },

  'basic-nov-26': {
    id: 'basic-nov-26',
    durationDays: 2,
    priceEUR: 999,
    schedule: {
      startDate: '2026-11-09',
      endDate: '2026-11-10',
      // Online-only cohort — badge + schema.org mogen geen in-person claimen (Pascal/Jorick, 22-09).
      courseMode: ['online'],
    },
    // CEST (+02:00): the deadline falls before the 25 October switch to CET.
    earlyBird: { discountPct: 30, deadline: '2026-10-15T00:00:00+02:00' },
    modules: twoDayCurriculum,
    cohortOf: 'basic',
    deliveryFormats: ['inCompany', 'publicCohort', 'remote'],
    // This cohort has run (9-10 November 2026); retired the same way as the
    // pilot — kept in the catalogue so its detail + booking routes still resolve.
    soldOut: true,
  },

  'basic-jan-27': {
    id: 'basic-jan-27',
    durationDays: 2,
    priceEUR: 999,
    schedule: {
      startDate: '2027-01-04',
      endDate: '2027-01-05',
      // Online-only cohort — badge + schema.org mogen geen in-person claimen.
      courseMode: ['online'],
    },
    // CET (+01:00): the deadline falls after the 25 October switch from CEST.
    // Extended on 1 December 2026 (was through 30 November) and reopened on
    // 17 December 2026 through 2 January 2027 (was through 14 December).
    earlyBird: { discountPct: 30, deadline: '2027-01-03T00:00:00+01:00' },
    modules: twoDayCurriculum,
    cohortOf: 'basic',
    deliveryFormats: ['inCompany', 'publicCohort', 'remote'],
  },
  basic: {
    id: 'basic',
    durationDays: 2,
    priceEUR: 999,
    modules: twoDayCurriculum,
    deliveryFormats: ['inCompany', 'publicCohort', 'remote'],
  },
  advanced: {
    id: 'advanced',
    durationDays: 1,
    priceEUR: 999,
    modules: [
      { id: 'team-rollout-playbook' },
      { id: 'agent-harnessing' },
      { id: 'governance-and-policy-gates' },
      { id: 'observability-and-cost' },
      { id: 'capstone-rollout-tabletop' },
    ],
    deliveryFormats: ['inCompany', 'publicCohort', 'remote'],
  },
};

// Display name (without date) per bookable training. The date is composed from the
// training's `schedule` via formatTrainingDateRange, so the label follows the
// schedule and never drifts — one source of truth for the Stripe line item and the
// confirmation email.
const TRAINING_NAME: Partial<Record<TrainingId, string>> = {
  pilot: 'Pilot - Basic Training',
  'discount-aug-26': 'Agentic Engineering Training',
  'basic-nov-26': 'Agentic Engineering Training',
  'basic-jan-27': 'Agentic Engineering Training',
};

// Human-facing label (name + date) for a booked training. Falls back to the raw id
// for trainings without a name or schedule (undated Basic/Advanced), matching the
// previous lookup behaviour.
export function trainingLabel(id: TrainingId, locale = 'nl'): string {
  const name = TRAINING_NAME[id];
  const schedule = trainings[id].schedule;
  if (!name || !schedule) return id;
  return `${name} (${formatTrainingDateRange(schedule.startDate, schedule.endDate, locale)})`;
}

// Calendar date in the Netherlands as YYYY-MM-DD, assembled from parts so the
// result doesn't depend on a locale's date pattern.
const amsterdamDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Amsterdam',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function isoDateInAmsterdam(now: Date): string {
  const parts = Object.fromEntries(amsterdamDate.formatToParts(now).map((p) => [p.type, p.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

// Whether a dated training is over: its last day (`schedule.endDate`) lies before
// today in the Netherlands. Undated trainings never end. Ended trainings stay
// reachable by URL but are kept out of search: no sitemap entry, noindex on the
// detail page, no Course in the homepage JSON-LD. `now` is injected for tests.
export function hasEnded(id: TrainingId, now: Date = new Date()): boolean {
  const schedule = trainings[id].schedule;
  return schedule !== undefined && isoDateInAmsterdam(now) > schedule.endDate;
}

// Whether a training's detail page belongs in search on its own URL: not a
// cohort (those canonicalise to their evergreen page) and not ended. Drives the
// sitemap, the detail page's noindex and the homepage JSON-LD Courses.
export function isSearchable(id: TrainingId, now: Date = new Date()): boolean {
  return !trainings[id].cohortOf && !hasEnded(id, now);
}

// The URL path search engines should treat as canonical for a training's detail
// page: the evergreen page for a cohort, the page itself otherwise.
export function canonicalTrainingPath(id: TrainingId): string {
  return `/trainings/${trainings[id].cohortOf ?? id}`;
}

// The cohorts of an evergreen training that have not ended, by start date.
// `includeSoldOut: false` (default) keeps only cohorts that can still be booked.
export function upcomingCohorts(
  base: TrainingId,
  now: Date = new Date(),
  { includeSoldOut = false }: { includeSoldOut?: boolean } = {},
): TrainingId[] {
  return (Object.values(trainings) as Training[])
    .filter((tr) => tr.cohortOf === base && tr.schedule && !hasEnded(tr.id, now))
    .filter((tr) => includeSoldOut || !tr.soldOut)
    .sort((a, b) => a.schedule!.startDate.localeCompare(b.schedule!.startDate))
    .map((tr) => tr.id);
}
