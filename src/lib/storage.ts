import AsyncStorage from '@react-native-async-storage/async-storage';
import { LANGS, type Lang } from './i18n';
import { STEPS } from '../data/steps';

const KEY = 'settle-mb/state';
const VERSION = 1;

export interface SavedState { lang: Lang; arrival: string | null; done: string[] }

export const DEFAULT_STATE: SavedState = { lang: 'en', arrival: null, done: [] };

/** Validates data read from storage, dropping anything unknown. */
export function sanitize(raw: unknown): SavedState {
  if (!raw || typeof raw !== 'object') return DEFAULT_STATE;
  const r = raw as Record<string, unknown>;
  if (r.version !== VERSION) return DEFAULT_STATE;
  const known = new Set(STEPS.map((s) => s.id));
  const lang = LANGS.includes(r.lang as Lang) ? (r.lang as Lang) : DEFAULT_STATE.lang;
  const arrival = typeof r.arrival === 'string' ? r.arrival : null;
  const done = Array.isArray(r.done) ? r.done.filter((id): id is string => typeof id === 'string' && known.has(id)) : [];
  return { lang, arrival, done: [...new Set(done)] };
}

export async function load(): Promise<SavedState> {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? sanitize(JSON.parse(json)) : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

export async function save(state: SavedState): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify({ version: VERSION, ...state }));
}

export async function clear(): Promise<void> {
  await AsyncStorage.removeItem(KEY);
}
