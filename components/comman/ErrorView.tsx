import { View, Text, StyleSheet } from 'react-native';
import { colors, fontSize, spacing } from '../../config/theme';

interface ErrorViewProps {
  message: string;
}

export function ErrorView({ message }: ErrorViewProps) {
  return (
    <View style={styles.centered}>
      <Text style={styles.error}>{message}</Text>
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
  error: {
    color: colors.error,
    fontSize: fontSize.body,
  },
});