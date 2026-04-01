import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useState, useMemo } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useVillages } from '../../Naruto/hooks/useVillage';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;


function generateTheme(name: string) {
  const palette = ['#aebac4'];

  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }

  const color = palette[Math.abs(hash) % palette.length];

  return {
    kanji: name.charAt(0).toUpperCase(),
    color,
    sub: name.replace('Village', '').trim(),
  };
}


function LoadingView({ kanji, message }: { kanji: string; message: string }) {
  return (
    <View style={styles.loadingRoot}>
      <Text style={styles.loadingKanji}>{kanji}</Text>
      <Text style={styles.loadingMessage}>{message}</Text>
    </View>
  );
}


function VillageCard({ village, onPress }: any) {
  const count = village.characters.length;
  const theme = generateTheme(village.name);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && { transform: [{ scale: 0.96 }] },
      ]}
    >
      <Text style={[styles.kanji, { color: theme.color + 'CC' }]}>
        {theme.kanji}
      </Text>

      <Text style={styles.title} numberOfLines={1}>
        {village.name}
      </Text>

      <Text style={styles.subtitle}>
        {theme.sub}
      </Text>

      <Text style={styles.count}>
        {count} shinobi
      </Text>
    </Pressable>
  );
}


export default function VillageScreen({ navigation }: any) {
  const { villages, loading, error } = useVillages();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return villages;
    return villages.filter(v =>
      v.name.toLowerCase().includes(query.toLowerCase())
    );
  }, [villages, query]);

  if (loading) return <LoadingView kanji="里" message="Loading Villages..." />;

  if (error) {
    return (
      <View style={styles.centered}>
        <Ionicons name="alert-circle-outline" size={32} color="#cc4444" />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Villages</Text>

        <View style={styles.search}>
          <Ionicons name="search" size={16} color="#666" />
          <TextInput
            placeholder="Search villages..."
            placeholderTextColor="#555"
            style={styles.input}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <VillageCard
            village={item}
            onPress={() =>
              navigation.navigate('VillageDetailScreen', { village: item })
            }
          />
        )}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },

  loadingRoot: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingKanji: {
    fontSize: 96,
    fontWeight: '900',
    color: '#1e1e1e',
    marginBottom: 24,
  },
  loadingMessage: {
    fontSize: 11,
    color: '#444',
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
  },

  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loading: {
    color: '#666',
  },

  errorText: {
    color: '#cc4444',
    marginTop: 6,
  },

  header: {
    paddingTop: Platform.OS === 'ios' ? 80 : 50,
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 10,
  },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 40,
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 8,
  },

  card: {
    width: CARD_WIDTH,
    height: 150,
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 14,
    marginBottom: 16,
    justifyContent: 'space-between',
  },

  kanji: {
    fontSize: 28,
    fontWeight: '900',
  },

  title: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },

  subtitle: {
    fontSize: 11,
    color: '#666',
  },

  count: {
    fontSize: 12,
    color: '#888',
  },
});