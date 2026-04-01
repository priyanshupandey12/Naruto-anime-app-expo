import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius, fontSize, layout } from '../../config/theme';

interface PaginationProps {
  page: number;
  onPrev: () => void;
  onNext: () => void;
}

export function Pagination({ page, onPrev, onNext }: PaginationProps) {
  const isFirst = page === 1;

  return (
    <View style={styles.wrap}>
      <Pressable
        onPress={onPrev}
        disabled={isFirst}
        style={[styles.btn, isFirst && styles.btnDisabled]}
      >
        <Ionicons
          name="arrow-back"
          size={16}
          color={isFirst ? colors.textDisabled : colors.textPrimary}
        />
        <Text style={[styles.btnText, isFirst && styles.btnTextDisabled]}>Prev</Text>
      </Pressable>

      <View style={styles.pageNumWrap}>
        <Text style={styles.pageNumText}>{page}</Text>
      </View>

      <Pressable onPress={onNext} style={styles.btn}>
        <Text style={styles.btnText}>Next</Text>
        <Ionicons name="arrow-forward" size={16} color={colors.textPrimary} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  btn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm - 2,
    backgroundColor: colors.bgSurface,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    borderWidth: 0.5,
    borderColor: colors.borderSubtle,
  },
  btnDisabled:     { opacity: 0.4 },
  btnText:         { color: colors.textPrimary, fontWeight: '700', fontSize: fontSize.base },
  btnTextDisabled: { color: colors.textDisabled },
  pageNumWrap: {
    width: layout.pageNumSize,
    height: layout.pageNumSize,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageNumText: { color: colors.textPrimary, fontSize: fontSize.lg, fontWeight: '800' },
});