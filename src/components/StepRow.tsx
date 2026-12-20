import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Step } from '../data/steps';
import { isRTL, tr, UI, type Lang } from '../lib/i18n';
import { colors } from './theme';

interface Props {
  step: Step;
  lang: Lang;
  done: boolean;
  overdue: boolean;
  due: string | null;
  onToggle: (id: string) => void;
}

export function StepRow({ step, lang, done, overdue, due, onToggle }: Props) {
  const rtl = isRTL(lang);
  const align = { textAlign: rtl ? 'right' : 'left', writingDirection: rtl ? 'rtl' : 'ltr' } as const;
  return (
    <Pressable
      onPress={() => onToggle(step.id)}
      style={[styles.row, rtl && styles.rowRTL]}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: done }}
      accessibilityLabel={tr(step.title, lang)}
      testID={`step-${step.id}`}
    >
      <View style={[styles.box, done && styles.boxDone]}>{done ? <Text style={styles.tick}>✓</Text> : null}</View>
      <View style={styles.body}>
        <Text style={[styles.title, align, done && styles.titleDone]}>{tr(step.title, lang)}</Text>
        <Text style={[styles.note, align]}>{tr(step.note, lang)}</Text>
        {due ? (
          <Text style={[styles.due, align, overdue && styles.overdue]}>
            {overdue ? tr(UI.overdue, lang) : tr(UI.due, lang)} · {due}
          </Text>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12, padding: 14, backgroundColor: colors.card, borderRadius: 12, borderWidth: 1, borderColor: colors.line, marginBottom: 8 },
  rowRTL: { flexDirection: 'row-reverse' },
  box: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: colors.accent, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  boxDone: { backgroundColor: colors.accent },
  tick: { color: '#fff', fontWeight: '700' },
  body: { flex: 1 },
  title: { fontSize: 16, fontWeight: '600', color: colors.ink },
  titleDone: { color: colors.muted, textDecorationLine: 'line-through' },
  note: { fontSize: 14, color: colors.muted, marginTop: 2 },
  due: { fontSize: 13, color: colors.muted, marginTop: 6 },
  overdue: { color: colors.danger, fontWeight: '600' },
});
