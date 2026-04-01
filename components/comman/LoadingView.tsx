
import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../config/theme';

interface LoadingViewProps {
  kanji?: string;
  message?: string;
}

export function LoadingView({
  kanji   = '忍',
  message = 'Loading...',
}: LoadingViewProps) {
  return (
    <View style={styles.centered}>
      <Text style={styles.kanji}>{kanji}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    backgroundColor: colors.bg,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing.md,
  },
  kanji: {
    fontSize: fontSize.hero,
    color: colors.primary,
    opacity: 0.4,
    fontWeight: '900',
  },
  message: {
    color: colors.primary,
    fontSize: fontSize.base,
    fontWeight: '600',
    letterSpacing: 1.5,
  },
});