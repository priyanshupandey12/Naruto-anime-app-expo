import { Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { colors, spacing, radius, fontSize } from '../../config/theme';

const FILTERS = ['All', 'Kage', 'Genin', 'ANBU'] as const;
export type Filter = typeof FILTERS[number];

interface FilterPillsProps {
  active: Filter;
  onChange: (f: Filter) => void;
}

export function FilterPills({ active, onChange }: FilterPillsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {FILTERS.map(f => (
        <Pressable
          key={f}
          onPress={() => onChange(f)}
          style={[styles.pill, active === f && styles.pillActive]}
        >
          <Text style={[styles.pillText, active === f && styles.pillTextActive]}>
            {f}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row:           { gap: spacing.sm, paddingHorizontal: spacing.base, paddingBottom: spacing.base },
  pill:          { paddingHorizontal: 14, paddingVertical: 7, borderRadius: radius.full, backgroundColor: colors.bgSurface, borderWidth: 0.5, borderColor: colors.borderSubtle },
  pillActive:    { backgroundColor: colors.primary, borderColor: colors.primary },
  pillText:      { fontSize: fontSize.md, fontWeight: '700', color: colors.textFaint, letterSpacing: 0.3 },
  pillTextActive: { color: colors.textPrimary },
});