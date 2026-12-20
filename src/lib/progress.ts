import { PHASES, STEPS, type Phase, type Step } from '../data/steps';

/** Ids of the steps the user has completed. */
export type DoneSet = ReadonlySet<string>;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Parses a strict YYYY-MM-DD date in UTC. Returns null when invalid. */
export function parseISODate(value: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(y, mo - 1, d));
  if (date.getUTCFullYear() !== y || date.getUTCMonth() !== mo - 1 || date.getUTCDate() !== d) return null;
  return date;
}

export function formatISODate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function dueDate(step: Step, arrival: Date): Date {
  return new Date(arrival.getTime() + step.dueOffsetDays * DAY_MS);
}

/** A step is overdue when it is not done and its due day is before today. */
export function isOverdue(step: Step, arrival: Date, done: DoneSet, today: Date): boolean {
  if (done.has(step.id)) return false;
  const todayUTC = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  return dueDate(step, arrival).getTime() < todayUTC;
}

export function toggle(done: DoneSet, id: string): Set<string> {
  const next = new Set(done);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export interface Progress { done: number; total: number; ratio: number }

export function progress(done: DoneSet, steps: Step[] = STEPS): Progress {
  const total = steps.length;
  const count = steps.filter((s) => done.has(s.id)).length;
  return { done: count, total, ratio: total === 0 ? 0 : count / total };
}

export interface Section { phase: Phase; data: Step[] }

/** Groups steps by phase, each phase sorted by due date (open steps first). */
export function sections(done: DoneSet, steps: Step[] = STEPS): Section[] {
  return PHASES.map((phase) => ({
    phase,
    data: steps
      .filter((s) => s.phase === phase)
      .sort((a, b) => Number(done.has(a.id)) - Number(done.has(b.id)) || a.dueOffsetDays - b.dueOffsetDays),
  })).filter((s) => s.data.length > 0);
}
