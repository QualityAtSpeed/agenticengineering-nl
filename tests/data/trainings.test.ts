import { describe, it, expect } from 'vitest';
import {
  trainings,
  trainingLabel,
  hasEnded,
  isSearchable,
  canonicalTrainingPath,
  upcomingCohorts,
  type ModuleId,
} from '@/data/trainings';

describe('trainings catalogue', () => {
  it('Basic is a 2-day training with 22 modules split 11 / 11 across two days', () => {
    const basic = trainings.basic;
    expect(basic.durationDays).toBe(2);
    expect(basic.priceEUR).toBe(999);

    const expected: { id: ModuleId; day: 1 | 2 }[] = [
      // Day 1 — fundamentals: from concept to first tooling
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
      { id: 'harnesses', day: 1 },
      // Day 2 — quality & advanced
      { id: 'failure-modes-ai-code', day: 2 },
      { id: 'test-first-with-agents', day: 2 },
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

    expect(basic.modules).toEqual(expected);
    expect(basic.modules.filter((m) => m.day === 1)).toHaveLength(11);
    expect(basic.modules.filter((m) => m.day === 2)).toHaveLength(11);
  });

  it('the 2-day cohorts (pilot, discount-aug-26, basic-nov-26) share the exact Basic curriculum', () => {
    expect(trainings.pilot.modules).toEqual(trainings.basic.modules);
    expect(trainings['discount-aug-26'].modules).toEqual(trainings.basic.modules);
    expect(trainings['basic-nov-26'].modules).toEqual(trainings.basic.modules);
    expect(trainings['basic-jan-27'].modules).toEqual(trainings.basic.modules);
  });

  it('the dated cohorts (pilot, discount-aug-26, basic-nov-26) carry a fixed schedule for structured data', () => {
    expect(trainings.pilot.schedule).toEqual({
      startDate: '2026-06-29',
      endDate: '2026-06-30',
      courseMode: ['online'],
    });
    expect(trainings['discount-aug-26'].schedule).toEqual({
      startDate: '2026-09-21',
      endDate: '2026-09-22',
      courseMode: ['online'],
    });
    expect(trainings['basic-nov-26'].schedule).toEqual({
      startDate: '2026-11-09',
      endDate: '2026-11-10',
      courseMode: ['online'],
    });
    expect(trainings['basic-jan-27'].schedule).toEqual({
      startDate: '2027-01-04',
      endDate: '2027-01-05',
      courseMode: ['online'],
    });
    expect(trainings.basic.schedule).toBeUndefined();
    expect(trainings.advanced.schedule).toBeUndefined();
  });

  it('discount-aug-26 is the Basic curriculum as a dated cohort with a 30% early-bird until 15 Sep', () => {
    const discountAug26 = trainings['discount-aug-26'];
    expect(discountAug26.durationDays).toBe(2);
    expect(discountAug26.priceEUR).toBe(999); // full cohort price, not the pilot rate
    expect(discountAug26.modules).toEqual(trainings.basic.modules); // same curriculum as Basic
    expect(discountAug26.earlyBird).toEqual({
      discountPct: 30,
      deadline: '2026-09-15T00:00:00+02:00',
    });
    // the base trainings carry no early-bird
    expect(trainings.basic.earlyBird).toBeUndefined();
    expect(trainings.pilot.earlyBird).toBeUndefined();
  });

  it('discount-aug-26 has run and is retired as sold out', () => {
    expect(trainings['discount-aug-26'].soldOut).toBe(true);
  });

  it('basic-nov-26 is the Basic curriculum as a dated cohort with a 30% early-bird until 15 Oct', () => {
    const nov = trainings['basic-nov-26'];
    expect(nov.durationDays).toBe(2);
    expect(nov.priceEUR).toBe(999); // full cohort price, not the pilot rate
    expect(nov.modules).toEqual(trainings.basic.modules); // same curriculum as Basic
    expect(nov.earlyBird).toEqual({
      discountPct: 30,
      // CEST (+02:00) — the deadline falls before the 25 Oct DST switch to CET.
      deadline: '2026-10-15T00:00:00+02:00',
    });
  });

  it('basic-nov-26 has run and is retired as sold out', () => {
    expect(trainings['basic-nov-26'].soldOut).toBe(true);
  });

  it('basic-jan-27 is the Basic curriculum as a dated cohort with a 30% early-bird until 15 Dec', () => {
    const jan = trainings['basic-jan-27'];
    expect(jan.durationDays).toBe(2);
    expect(jan.priceEUR).toBe(999);
    expect(jan.modules).toEqual(trainings.basic.modules);
    expect(jan.earlyBird).toEqual({
      discountPct: 30,
      // CET (+01:00) — the deadline falls after the 25 Oct DST switch.
      deadline: '2026-12-15T00:00:00+01:00',
    });
    expect(jan.soldOut).toBeUndefined();
  });

  it('Advanced is a 1-day training with 5 modules and no day tags', () => {
    const adv = trainings.advanced;
    expect(adv.durationDays).toBe(1);
    expect(adv.priceEUR).toBe(999);

    const expected: { id: ModuleId }[] = [
      { id: 'team-rollout-playbook' },
      { id: 'agent-harnessing' },
      { id: 'governance-and-policy-gates' },
      { id: 'observability-and-cost' },
      { id: 'capstone-rollout-tabletop' },
    ];

    expect(adv.modules).toEqual(expected);
  });

  it('both trainings still support all 3 delivery formats', () => {
    for (const t of Object.values(trainings)) {
      expect(t.deliveryFormats).toEqual(['inCompany', 'publicCohort', 'remote']);
    }
  });
});

describe('trainingLabel', () => {
  it('composes the name with the date range derived from the schedule (Dutch)', () => {
    expect(trainingLabel('pilot')).toBe('Pilot - Basic Training (29 en 30 juni 2026)');
    expect(trainingLabel('discount-aug-26')).toBe(
      'Agentic Engineering Training (21 en 22 september 2026)',
    );
    expect(trainingLabel('basic-nov-26')).toBe(
      'Agentic Engineering Training (9 en 10 november 2026)',
    );
    expect(trainingLabel('basic-jan-27')).toBe(
      'Agentic Engineering Training (4 en 5 januari 2027)',
    );
  });

  it('falls back to the raw id for undated trainings (behaviour-preserving)', () => {
    expect(trainingLabel('basic')).toBe('basic');
    expect(trainingLabel('advanced')).toBe('advanced');
  });
});

describe('hasEnded', () => {
  it('is false for trainings without a fixed schedule', () => {
    const farFuture = new Date('2030-01-01T12:00:00Z');
    expect(hasEnded('basic', farFuture)).toBe(false);
    expect(hasEnded('advanced', farFuture)).toBe(false);
  });

  it('is false before and during the training', () => {
    expect(hasEnded('basic-nov-26', new Date('2026-10-30T12:00:00Z'))).toBe(false);
    expect(hasEnded('pilot', new Date('2026-06-29T08:00:00Z'))).toBe(false);
  });

  it('is false until the last training day is over in the Netherlands', () => {
    // 23:30 on 30 June in Amsterdam (CEST, UTC+2): still the pilot's last day.
    expect(hasEnded('pilot', new Date('2026-06-30T21:30:00Z'))).toBe(false);
  });

  it('is true from the day after the last training day in the Netherlands', () => {
    // 00:30 on 1 July in Amsterdam, while UTC is still on 30 June.
    expect(hasEnded('pilot', new Date('2026-06-30T22:30:00Z'))).toBe(true);
    expect(hasEnded('discount-aug-26', new Date('2026-10-30T12:00:00Z'))).toBe(true);
  });
});

describe('isSearchable', () => {
  const NOW = new Date('2026-11-26T12:00:00Z');

  it('keeps the evergreen trainings searchable', () => {
    expect(isSearchable('basic', NOW)).toBe(true);
    expect(isSearchable('advanced', NOW)).toBe(true);
  });

  it('never makes a cohort searchable on its own URL, open or ended', () => {
    expect(isSearchable('basic-jan-27', NOW)).toBe(false);
    expect(isSearchable('basic-nov-26', NOW)).toBe(false);
    expect(isSearchable('pilot', NOW)).toBe(false);
  });
});

describe('canonicalTrainingPath', () => {
  it('points a cohort at its evergreen page', () => {
    expect(canonicalTrainingPath('basic-jan-27')).toBe('/trainings/basic');
    expect(canonicalTrainingPath('pilot')).toBe('/trainings/basic');
  });

  it('keeps an evergreen page on itself', () => {
    expect(canonicalTrainingPath('basic')).toBe('/trainings/basic');
    expect(canonicalTrainingPath('advanced')).toBe('/trainings/advanced');
  });
});

describe('upcomingCohorts', () => {
  it('lists the bookable basic cohorts that have not ended, by start date', () => {
    expect(upcomingCohorts('basic', new Date('2026-06-01T12:00:00Z'))).toEqual(['basic-jan-27']);
  });

  it('can include sold-out cohorts', () => {
    expect(
      upcomingCohorts('basic', new Date('2026-10-30T12:00:00Z'), { includeSoldOut: true }),
    ).toEqual(['basic-nov-26', 'basic-jan-27']);
  });

  it('is empty once every cohort has ended, and for trainings without cohorts', () => {
    expect(upcomingCohorts('basic', new Date('2027-01-10T12:00:00Z'))).toEqual([]);
    expect(upcomingCohorts('advanced')).toEqual([]);
  });

  it('marks every dated cohort as a cohort of basic', () => {
    for (const id of ['pilot', 'discount-aug-26', 'basic-nov-26', 'basic-jan-27'] as const) {
      expect(trainings[id].cohortOf, id).toBe('basic');
    }
  });
});
