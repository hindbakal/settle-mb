import { useEffect, useMemo, useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LanguagePicker } from './src/components/LanguagePicker';
import { ProgressBar } from './src/components/ProgressBar';
import { StepRow } from './src/components/StepRow';
import { colors } from './src/components/theme';
import { isRTL, tr, UI, type Lang } from './src/lib/i18n';
import { dueDate, formatISODate, isOverdue, parseISODate, progress, sections, toggle } from './src/lib/progress';
import { clear, DEFAULT_STATE, load, save } from './src/lib/storage';

export default function App() {
  return (
    <SafeAreaProvider>
      <Checklist />
    </SafeAreaProvider>
  );
}

function Checklist() {
  const [ready, setReady] = useState(false);
  const [lang, setLang] = useState<Lang>(DEFAULT_STATE.lang);
  const [arrivalText, setArrivalText] = useState('');
  const [done, setDone] = useState<Set<string>>(new Set());

  useEffect(() => {
    load().then((s) => {
      setLang(s.lang);
      setArrivalText(s.arrival ?? '');
      setDone(new Set(s.done));
      setReady(true);
    });
  }, []);

  const arrival = parseISODate(arrivalText);
  useEffect(() => {
    if (ready) save({ lang, arrival: arrival ? arrivalText.trim() : null, done: [...done] });
  }, [ready, lang, arrivalText, done]);

  const p = progress(done);
  const data = useMemo(() => sections(done), [done]);
  const rtl = isRTL(lang);
  const align = { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' } as const;
  const today = new Date();

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="dark" />
      <SectionList
        contentContainerStyle={styles.list}
        sections={data}
        keyExtractor={(s) => s.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={[styles.headRow, rtl && styles.rowRTL]}>
              <Text style={[styles.h1, align]}>{tr(UI.title, lang)}</Text>
              <LanguagePicker value={lang} onChange={setLang} />
            </View>
            <Text style={[styles.label, align]}>{tr(UI.arrival, lang)}</Text>
            <TextInput
              value={arrivalText}
              onChangeText={setArrivalText}
              placeholder={tr(UI.arrivalHint, lang)}
              style={[styles.input, align]}
              inputMode="numeric"
              testID="arrival-input"
            />
            {arrivalText.length > 0 && !arrival ? (
              <Text style={[styles.error, align]}>{tr(UI.invalidDate, lang)}</Text>
            ) : null}
            <Text style={[styles.count, align]} testID="progress-label">
              {p.done}/{p.total} {tr(UI.done, lang)}
            </Text>
            <ProgressBar ratio={p.ratio} label={`${p.done}/${p.total}`} />
          </View>
        }
        renderSectionHeader={({ section }) => (
          <Text style={[styles.h2, align]}>{tr(UI.phases[section.phase], lang)}</Text>
        )}
        renderItem={({ item }) => (
          <StepRow
            step={item}
            lang={lang}
            done={done.has(item.id)}
            overdue={arrival ? isOverdue(item, arrival, done, today) : false}
            due={arrival ? formatISODate(dueDate(item, arrival)) : null}
            onToggle={(id) => setDone((d) => toggle(d, id))}
          />
        )}
        ListFooterComponent={
          <Pressable
            onPress={() => {
              setDone(new Set());
              clear();
            }}
            style={styles.reset}
            accessibilityRole="button"
          >
            <Text style={styles.resetText}>{tr(UI.reset, lang)}</Text>
          </Pressable>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  list: { padding: 16, paddingBottom: 48 },
  header: { gap: 8, marginBottom: 8 },
  headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 12 },
  rowRTL: { flexDirection: 'row-reverse' },
  h1: { fontSize: 24, fontWeight: '700', color: colors.ink, flexShrink: 1 },
  h2: { fontSize: 18, fontWeight: '700', color: colors.ink, marginTop: 20, marginBottom: 8 },
  label: { fontSize: 14, color: colors.muted, marginTop: 8 },
  input: { borderWidth: 1, borderColor: colors.line, borderRadius: 10, padding: 12, backgroundColor: colors.card, fontSize: 16 },
  error: { color: colors.danger, fontSize: 13 },
  count: { fontSize: 14, color: colors.muted, marginTop: 8 },
  reset: { marginTop: 24, alignSelf: 'center', padding: 12 },
  resetText: { color: colors.muted, textDecorationLine: 'underline' },
});
