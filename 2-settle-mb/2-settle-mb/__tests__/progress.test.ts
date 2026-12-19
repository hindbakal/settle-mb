import { STEPS, type Step } from '../src/data/steps';
import { dueDate, formatISODate, isOverdue, parseISODate, progress, sections, toggle } from '../src/lib/progress';

const step = (id: string, offset: number, phase: Step['phase'] = 'firstWeek'): Step => ({
  id, phase, dueOffsetDays: offset, title: { en: id, fr: id, ar: id }, note: { en: '', fr: '', ar: '' },
});

describe('parseISODate', () => {
  it('accepts a valid date', () => {
    expect(formatISODate(parseISODate('2027-03-15')!)).toBe('2027-03-15');
  });
  it.each(['', '2027-3-15', '2027-02-30', '15/03/2027', 'abc'])('rejects %p', (v) => {
    expect(parseISODate(v)).toBeNull();
  });
});

describe('dueDate and isOverdue', () => {
  const arrival = parseISODate('2027-03-15')!;
  it('counts days from arrival', () => {
    expect(formatISODate(dueDate(step('a', -7), arrival))).toBe('2027-03-08');
    expect(formatISODate(dueDate(step('b', 10), arrival))).toBe('2027-03-25');
  });
  it('flags only open steps whose due day has passed', () => {
    const today = parseISODate('2027-03-20')!;
    expect(isOverdue(step('a', 3), arrival, new Set(), today)).toBe(true);
    expect(isOverdue(step('a', 3), arrival, new Set(['a']), today)).toBe(false);
    expect(isOverdue(step('b', 5), arrival, new Set(), today)).toBe(false);
  });
});

describe('toggle and progress', () => {
  it('toggles without mutating the input', () => {
    const start = new Set(['x']);
    expect([...toggle(start, 'y')].sort()).toEqual(['x', 'y']);
    expect([...toggle(start, 'x')]).toEqual([]);
    expect([...start]).toEqual(['x']);
  });
  it('computes the ratio', () => {
    expect(progress(new Set(['a']), [step('a', 0), step('b', 0)])).toEqual({ done: 1, total: 2, ratio: 0.5 });
    expect(progress(new Set(), []).ratio).toBe(0);
  });
});

describe('sections', () => {
  it('groups by phase and puts open steps first, by due date', () => {
    const steps = [step('late', 9), step('early', 1), step('finished', 0), step('pre', -5, 'before')];
    const result = sections(new Set(['finished']), steps);
    expect(result.map((s) => s.phase)).toEqual(['before', 'firstWeek']);
    expect(result[1].data.map((s) => s.id)).toEqual(['early', 'late', 'finished']);
  });
});

describe('step data', () => {
  it('has unique ids and every language filled in', () => {
    expect(new Set(STEPS.map((s) => s.id)).size).toBe(STEPS.length);
    for (const s of STEPS) {
      for (const lang of ['en', 'fr', 'ar'] as const) {
        expect(s.title[lang].length).toBeGreaterThan(0);
        expect(s.note[lang].length).toBeGreaterThan(0);
      }
    }
  });
});
