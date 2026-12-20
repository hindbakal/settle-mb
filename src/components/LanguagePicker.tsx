import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LANGS, type Lang } from '../lib/i18n';
import { colors } from './theme';

const LABEL: Record<Lang, string> = { en: 'EN', fr: 'FR', ar: 'ع' };

export function LanguagePicker({ value, onChange }: { value: Lang; onChange: (l: Lang) => void }) {
  return (
    <View style={styles.wrap} accessibilityRole="radiogroup">
      {LANGS.map((l) => (
        <Pressable
          key={l}
          onPress={() => onChange(l)}
          style={[styles.chip, value === l && styles.active]}
          accessibilityRole="radio"
          accessibilityState={{ selected: value === l }}
          testID={`lang-${l}`}
        >
          <Text style={[styles.label, value === l && styles.labelActive]}>{LABEL[l]}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', gap: 6 },
  chip: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1, borderColor: colors.line, backgroundColor: colors.card },
  active: { backgroundColor: colors.accent, borderColor: colors.accent },
  label: { color: colors.ink, fontWeight: '600' },
  labelActive: { color: '#fff' },
});
