import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_STATE, load, sanitize, save } from '../src/lib/storage';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

beforeEach(() => AsyncStorage.clear());

it('round-trips saved state', async () => {
  await save({ lang: 'fr', arrival: '2027-03-15', done: ['sin', 'bank'] });
  expect(await load()).toEqual({ lang: 'fr', arrival: '2027-03-15', done: ['sin', 'bank'] });
});

it('returns defaults when nothing or garbage is stored', async () => {
  expect(await load()).toEqual(DEFAULT_STATE);
  await AsyncStorage.setItem('settle-mb/state', '{not json');
  expect(await load()).toEqual(DEFAULT_STATE);
});

it('drops unknown step ids, bad languages and old versions', () => {
  expect(sanitize({ version: 1, lang: 'de', arrival: 5, done: ['sin', 'nope', 'sin', 3] })).toEqual({
    lang: 'en', arrival: null, done: ['sin'],
  });
  expect(sanitize({ version: 0, lang: 'fr', done: ['sin'] })).toEqual(DEFAULT_STATE);
});
