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
import { useClans } from '../../Naruto/hooks/useClan';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

const MUTED = '#aaaaaa';


function getAccentColor(name: string) {
  const colors = [ '#aebac4'];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colors[Math.abs(hash) % colors.length];
}


function ClanCard({ clan, onPress }: any) {
  const baseName = clan.name.replace(/\s*\(.*?\)/g, '').trim();
  const count = clan.characters.length;
  const accent = getAccentColor(baseName);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && { transform: [{ scale: 0.96 }] },
      ]}
    >
      <Text style={[styles.kanji, { color: accent + 'CC' }]}>
        {baseName.charAt(0)}
      </Text>

      <Text style={styles.title} numberOfLines={1}>
        {baseName}
      </Text>

      <Text style={styles.count}>
        {count} members
      </Text>
    </Pressable>
  );
}


export default function ClanScreen({ navigation }: any) {
  const { clans } = useClans();

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<'alpha' | 'members'>('alpha');
  const [ascending, setAscending] = useState(true);

  const filtered = useMemo(() => {
    let data = clans;

    if (query.trim()) {
      const q = query.toLowerCase();
      data = data.filter(c => c.name.toLowerCase().includes(q));
    }

    data = [...data].sort((a, b) => {
      if (sortBy === 'alpha') {
        return ascending
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      } else {
        return ascending
          ? a.characters.length - b.characters.length
          : b.characters.length - a.characters.length;
      }
    });

    return data;
  }, [clans, query, sortBy, ascending]);

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Clans</Text>

        <View style={styles.search}>
          <Ionicons name="search" size={16} color={MUTED} />
          <TextInput
            placeholder="Search..."
            placeholderTextColor="#555"
            style={styles.input}
            value={query}
            onChangeText={setQuery}
          />
        </View>

        <View style={styles.filterRow}>
          <Pressable
            onPress={() => setSortBy('alpha')}
            style={[styles.filterBtn, sortBy === 'alpha' && styles.activeFilter]}
          >
            <Text style={styles.filterText}>A–Z</Text>
          </Pressable>

          <Pressable
            onPress={() => setSortBy('members')}
            style={[styles.filterBtn, sortBy === 'members' && styles.activeFilter]}
          >
            <Text style={styles.filterText}>Members</Text>
          </Pressable>

          <Pressable
            onPress={() => setAscending(prev => !prev)}
            style={styles.sortIcon}
          >
            <Ionicons
              name={ascending ? 'arrow-up' : 'arrow-down'}
              size={18}
              color={MUTED}
            />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ClanCard
            clan={item}
            onPress={() =>
              navigation.navigate('ClanDetailScreen', { clan: item })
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

  header: {
    paddingTop: Platform.OS === 'ios' ? 80 : 50,
    marginTop: 10,
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 12,
  },

  search: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#111',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: 10,
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 8,
  },

  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  filterBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#111',
    marginRight: 8,
  },

  activeFilter: {
    backgroundColor: '#222',
  },

  filterText: {
    color: MUTED,
    fontSize: 12,
    fontWeight: '600',
  },

  sortIcon: {
    marginLeft: 'auto',
    padding: 6,
  },

  listContent: {
    padding: 16,
  },

  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  card: {
    width: CARD_WIDTH,
    height: 140,
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 14,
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

  count: {
    fontSize: 12,
    color: MUTED,
  },
});