import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
  StatusBar,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useState, useMemo, useEffect } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL,PAGINATION } from '../../config/constant';


const { width } = Dimensions.get('window');
const GAP       = 10;
const H_PAD     = 16;
const CARD_W    = (width - H_PAD * 2 - GAP) / 2;

const BG     = '#080808';
const CARD   = '#0d0d0d';
const LINE   = '#1c1c1c';
const ACCENT = '#c8a96e';   


interface CollectionItem {
  id: number;
  name: string;
  characters?: number[];
  members?: number[];
}

interface ApiResponse {
  currentPage: number;
  pageSize: number;
  total: number;
  [key: string]: any;
}

interface RouteParams {
  endpoint: string;
  title: string;
  singularLabel: string;
  kanji: string;
}


function extractItems(json: ApiResponse, endpoint: string): CollectionItem[] {
  if (Array.isArray(json[endpoint])) return json[endpoint];
  const camel = endpoint.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  if (Array.isArray(json[camel])) return json[camel];
  const found = Object.values(json).find(v => Array.isArray(v));
  return (found as CollectionItem[]) ?? [];
}

function getMemberCount(item: CollectionItem): number {
  return (item.characters ?? item.members ?? []).length;
}


function useCollection(endpoint: string) {
  const [data, setData]       = useState<CollectionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState<string | null>(null);

  useEffect(() => {
    fetch(`${API_BASE_URL}/${endpoint}?page=${PAGINATION.DEFAULT_PAGE}&limit=${PAGINATION.DEFAULT_LIMIT}`)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<ApiResponse>;
      })
      .then(json => {
        const items  = extractItems(json, endpoint);
        const sorted = [...items].sort((a, b) => getMemberCount(b) - getMemberCount(a));
        setData(sorted);
      })
      .catch(e => setError(e.message ?? 'Failed to load'))
      .finally(() => setLoading(false));
  }, [endpoint]);

  return { data, loading, error };
}


function GridCard({
  item,
  singularLabel,
  onPress,
}: {
  item: CollectionItem;
  singularLabel: string;
  onPress: () => void;
}) {
  const count = getMemberCount(item);
  const hasMembers = count > 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={[styles.cardCount, hasMembers && styles.cardCountAccent]}>
        {hasMembers ? count : '—'}
      </Text>
      <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
      <Text style={styles.cardSub}>
        {hasMembers ? `${singularLabel}${count !== 1 ? 's' : ''}` : 'no members'}
      </Text>
    </Pressable>
  );
}


export default function CollectionListScreen({ route, navigation }: any) {
  const { endpoint, title, singularLabel, kanji } =
    route.params as RouteParams;

  const { data, loading, error } = useCollection(endpoint);
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return data;
    const q = query.toLowerCase();
    return data.filter(item => item.name.toLowerCase().includes(q));
  }, [data, query]);

  if (loading) {
    return (
      <View style={[styles.root, styles.centered]}>
        <StatusBar barStyle="light-content" />
        <ActivityIndicator color={ACCENT} size="small" />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.root, styles.centered]}>
        <StatusBar barStyle="light-content" />
        <Ionicons name="alert-circle-outline" size={28} color="#444" />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={
          filtered.length === 0 ? styles.emptyContainer : styles.listContent
        }
        keyboardShouldPersistTaps="handled"

        ListHeaderComponent={
          <View>
            <View style={styles.topBar}>
              <Pressable
                onPress={() => navigation.goBack()}
                style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.4 }]}
                hitSlop={8}
              >
                <Ionicons name="chevron-back" size={20} color="#666" />
              </Pressable>
            </View>

            <View style={styles.hero}>
              <View>
                <Text style={styles.heroSup}>Collection</Text>
                <Text style={styles.heroTitle}>{title}</Text>
              </View>
              <View style={styles.totalBadge}>
                <Text style={styles.totalNum}>{data.length}</Text>
                <Text style={styles.totalLabel}>total</Text>
              </View>
            </View>

            <View style={styles.rule} />

            <View style={styles.searchWrap}>
              <Ionicons name="search" size={13} color="#333" />
              <TextInput
                style={styles.searchInput}
                value={query}
                onChangeText={setQuery}
                placeholder="Search..."
                placeholderTextColor="#2e2e2e"
                returnKeyType="search"
                clearButtonMode="while-editing"
              />
              {query.length > 0 && (
                <Pressable onPress={() => setQuery('')} hitSlop={8}>
                  <Ionicons name="close-circle" size={14} color="#444" />
                </Pressable>
              )}
            </View>
          </View>
        }

        renderItem={({ item }) => (
          <GridCard
            item={item}
            singularLabel={singularLabel}
            onPress={() =>
              navigation.navigate('CollectionDetailScreen', {
                item,
                title:         item.name,
                singularLabel,
                kanji,
              })
            }
          />
        )}

        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>
              {query ? `No results for "${query}"` : `No ${title.toLowerCase()} found`}
            </Text>
          </View>
        }

        ListFooterComponent={<View style={{ height: 32 }} />}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    fontSize: 11,
    color: '#333',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginTop: 6,
  },
  errorText: {
    fontSize: 12,
    color: '#444',
    textAlign: 'center',
    paddingHorizontal: 32,
    marginTop: 6,
  },

  topBar: {
    paddingTop: 50,
    paddingHorizontal: 12,
    paddingBottom: 4,
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },

  hero: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: H_PAD,
    paddingBottom: 14,
  },
  heroSup: {
    fontSize: 9,
    color: '#2e2e2e',
    fontWeight: '600',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#e0e0e0',
    letterSpacing: 0.2,
  },
  totalBadge: {
    alignItems: 'flex-end',
    borderWidth: 0.5,
    borderColor: ACCENT + '33',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: ACCENT + '08',
  },
  totalNum: {
    fontSize: 18,
    fontWeight: '700',
    color: ACCENT,
    lineHeight: 20,
  },
  totalLabel: {
    fontSize: 8,
    color: ACCENT + '88',
    fontWeight: '600',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  rule: {
    height: 0.5,
    backgroundColor: ACCENT + '55',
    marginHorizontal: H_PAD,
    marginBottom: 14,
  },

  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: H_PAD,
    marginBottom: 14,
    backgroundColor: CARD,
    borderRadius: 6,
    borderWidth: 0.5,
    borderColor: LINE,
    paddingHorizontal: 12,
    height: 38,
  },
  searchInput: {
    flex: 1,
    fontSize: 12,
    color: '#888',
    paddingVertical: 0,
    marginLeft: 8,
  },

  listContent: {
    paddingHorizontal: H_PAD,
  },
  columnWrapper: {
    gap: GAP,
    marginBottom: GAP,
  },

  card: {
    width: CARD_W,
    backgroundColor: CARD,
    borderWidth: 0.5,
    borderColor: LINE,
    borderRadius: 6,
    padding: 14,
    overflow: 'hidden',
  },
  cardPressed: {
    backgroundColor: '#111',
  },
  cardCount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2a2a2a',
    letterSpacing: -0.5,
    marginTop: 4,
    marginBottom: 6,
  },
  cardCountAccent: {
    color: ACCENT,
  },
  cardName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#c8c8c8',
    lineHeight: 18,
    marginBottom: 6,
  },
  cardSub: {
    fontSize: 10,
    color: '#2e2e2e',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  emptyContainer: { flexGrow: 1 },
  emptyWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: 13,
    color: '#2a2a2a',
    textAlign: 'center',
  },
});