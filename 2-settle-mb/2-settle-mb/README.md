# Settle MB

[![CI](https://github.com/hindbakal/settle-mb/actions/workflows/ci.yml/badge.svg)](https://github.com/hindbakal/settle-mb/actions/workflows/ci.yml)

An offline-first mobile checklist for newcomers to Manitoba, in **English, French and Arabic**.

Enter your arrival date and the app works out a due date for each step: documents to translate before you leave, a Social Insurance Number and health coverage in the first week, school and a long-term lease in the first month. Progress is saved on the phone, with no account and no network needed.

> Screenshots: _to add_ (`docs/screenshot-en.png`, `docs/screenshot-ar.png`)

## Features

- Three languages, switchable at any time, with right-to-left layout for Arabic
- Due dates computed from the arrival date, with overdue steps highlighted
- Open steps sorted first within each phase
- Works fully offline; state stored locally with AsyncStorage and validated on load
- Accessible: checkbox, radio and progress-bar roles for screen readers

## Tech

React Native 0.88 · Expo SDK 58 · TypeScript (strict) · Jest + React Native Testing Library · GitHub Actions

```
App.tsx                 screen: header, arrival date, sections
src/data/steps.ts       the checklist content (3 languages)
src/lib/progress.ts     pure logic: dates, overdue, sorting, progress
src/lib/storage.ts      versioned local persistence with validation
src/lib/i18n.ts         translations and RTL helper
src/components/         StepRow, ProgressBar, LanguagePicker
__tests__/              unit and UI tests
```

## Run it

```bash
git clone https://github.com/hindbakal/settle-mb.git
cd settle-mb
npm install
npx expo start        # scan the QR code with Expo Go on your phone
npm test              # unit and UI tests
npm run typecheck
```

## Roadmap

- [ ] Local notifications a few days before each due date
- [ ] Custom steps added by the user
- [ ] Laravel API to sync the checklist across a family's phones

## Note

The steps are general guidance. Always check the official government page for each one, since rules and documents change.

## Author

**Hind Bakal**, web and mobile application developer · [Portfolio](https://hindbakal.github.io) · [GitHub](https://github.com/hindbakal) · [LinkedIn](https://www.linkedin.com/in/hind-bakal-42222158)

## Licence

MIT
