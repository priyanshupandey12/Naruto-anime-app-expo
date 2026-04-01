import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  StatusBar,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useState, useCallback, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { API_BASE_URL} from '../../config/constant';


const PAGE_SIZE = 10;

const SCREEN_WIDTH = Dimensions.get('window').width;
const COLUMNS = 3;
const CARD_GAP = 10;
const HORIZONTAL_PADDING = 16;
const CARD_WIDTH = (SCREEN_WIDTH - HORIZONTAL_PADDING * 2 - CARD_GAP * COLUMNS) / COLUMNS;


interface CollectionItem {
  id: number;
  name: string;
  characters?: number[];
  members?: number[];
}

interface Character {
  id: number;
  name: string;
  images: string[];
  rank?: {
    ninjaRank?: Record<string, string>;
  };
}


function getLatestRank(rank?: Character['rank']): string | undefined {
  if (!rank?.ninjaRank) return undefined;
  const entries = Object.entries(rank.ninjaRank);
  if (!entries.length) return undefined;
  const priority = ['Gaiden', 'Blank Period', 'Part II', 'Part I'];
  for (const p of priority) {
    const found = entries.find(([k]) => k.includes(p));
    if (found) return found[1];
  }
  return entries[entries.length - 1][1];
}

function getMemberIds(item: CollectionItem): number[] {
  return item.characters ?? item.members ?? [];
}


function CharacterCard({
  character,
  accentColor,
  isLast,
}: {
  character: Character;
  accentColor: string;
  isLast?: boolean;
}) {
  const rank = getLatestRank(character.rank);
  const avatar = character.images?.[0];

  return (
    <View style={[styles.card, { width: CARD_WIDTH }, isLast && { marginRight: 0 }]}>
      <View style={[styles.avatarWrap, { borderColor: accentColor + '44' }]}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.avatar} resizeMode="cover" />
        ) : (
          <View style={[styles.avatarFallback, { backgroundColor: accentColor + '22' }]}>
            <Text style={[styles.avatarFallbackText, { color: accentColor }]}>
              {character.name.charAt(0)}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.charName} numberOfLines={1}>{character.name}</Text>
      {rank ? (
        <Text style={[styles.charRank, { color: accentColor }]} numberOfLines={1}>
          {rank}
        </Text>
      ) : (
        <Text style={styles.charRankEmpty}>Unknown</Text>
      )}
    </View>
  );
}




export default function CollectionDetailScreen({ route, navigation }: any) {

  const {
    item,
    title,
    singularLabel,
    accentColor,
    kanji,
    bg,
  } = route.params as {
    item: CollectionItem;
    title: string;
    singularLabel: string;
    accentColor: string;
    kanji: string;
    bg: string;
  };

  const memberIds = getMemberIds(item);
  const totalIds = memberIds.length;

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialising, setInitialising] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);

  const hasMore = page * PAGE_SIZE < totalIds;

  const loadPage = useCallback(async (pageIndex: number) => {
    if (loading) return;
    setLoading(true);
    setError(null);

    const start = pageIndex * PAGE_SIZE;
    const slice = memberIds.slice(start, start + PAGE_SIZE);

    try {
      const results = await Promise.allSettled(
        slice.map(id =>
          fetch(`${API_BASE_URL}/characters/${id}`)
            .then(r => {
              if (!r.ok) throw new Error(`${r.status}`);
              return r.json() as Promise<Character>;
            })
        )
      );

      const loaded = results
        .filter((r): r is PromiseFulfilledResult<Character> => r.status === 'fulfilled')
        .map(r => r.value);

      setCharacters(prev => [...prev, ...loaded]);
      pageRef.current = pageIndex + 1;
      setPage(pageIndex + 1);
    } catch (e: any) {
      setError(e.message ?? 'Failed to load characters');
    } finally {
      setLoading(false);
      setInitialising(false);
    }
  }, [loading, memberIds]);

  useState(() => {
    if (totalIds > 0) {
      loadPage(0);
    } else {
      setInitialising(false);
    }
  });


  const ListHeader = (
    <View>
      <View style={styles.topBar}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </Pressable>
      </View>

      <View style={[styles.hero, { backgroundColor: bg }]}>
        <View style={[styles.heroKanjiWrap, { borderColor: accentColor + '33' }]}>
          <Text style={[styles.heroKanji, { color: accentColor }]}>{kanji}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.heroSup}>{singularLabel.toUpperCase()}</Text>
          <Text style={styles.heroTitle} numberOfLines={2}>{title}</Text>
        </View>
   
      </View>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Members</Text>
        {characters.length > 0 && (
          <Text style={styles.sectionCount}>{characters.length} of {totalIds}</Text>
        )}
      </View>
    </View>
  );

  const ListFooter = (
    <View style={styles.footerWrap}>
      {loading && !initialising && (
        <ActivityIndicator color={accentColor} size="small" style={{ marginVertical: 16 }} />
      )}
      {!loading && hasMore && (
        <Pressable
          onPress={() => loadPage(pageRef.current)}
          style={({ pressed }) => [
            styles.loadMoreBtn,
            { borderColor: accentColor + '55' },
            pressed && { opacity: 0.7 },
          ]}
        >
          <Text style={styles.loadMoreText}>
            Load more  ({totalIds - characters.length} remaining)
          </Text>
          <Ionicons name="chevron-down" size={14} color={accentColor} />
        </Pressable>
      )}
      {!loading && !hasMore && characters.length > 0 && (
        <Text style={styles.allLoaded}>All {totalIds} members loaded</Text>
      )}
      <View style={{ height: 32 }} />
    </View>
  );



  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />
      <FlatList
        data={characters}
        keyExtractor={item => String(item.id)}
        numColumns={COLUMNS}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gridContent}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item, index }) => (
          <CharacterCard
            character={item}
            accentColor={accentColor}
            isLast={(index + 1) % COLUMNS === 0}
          />
        )}
        ListEmptyComponent={
          totalIds === 0 ? (
            <View style={styles.emptyWrap}>
              <Text style={styles.emptyKanji}>{kanji}</Text>
              <Text style={styles.emptyText}>No members listed</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}


const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0a0a0a'},

  topBar: {
    paddingTop: 50 ,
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
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    marginBottom: 4,
  },
  heroKanjiWrap: {
    width: 56,
    height: 56,
    borderRadius: 16,
    borderWidth: 0.5,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111',
    marginRight: 14,
  },
  heroKanji: { fontSize: 26, fontWeight: '900' },
  heroSup: {
    fontSize: 10,
    color: '#888',
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.3,
  },
  heroBadge: { alignItems: 'flex-end' },
  heroBadgeNum: { fontSize: 24, fontWeight: '900', lineHeight: 26 },
  heroBadgeLabel: {
    fontSize: 9,
    color: '#888',
    fontWeight: '700',
    letterSpacing: 1,
  },

  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
    letterSpacing: 1.2,
  },
  sectionCount: { fontSize: 11, color: '#666', fontWeight: '600' },


  gridContent: { paddingBottom: 16 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: HORIZONTAL_PADDING,
    justifyContent: 'space-between',
  },
  row: {
    paddingHorizontal: HORIZONTAL_PADDING,
    marginBottom: CARD_GAP,
  },


  card: {
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 6,
    backgroundColor: '#1a1a1a',
    borderRadius: 14,
    borderWidth: 0.5,
    borderColor: '#2e2e2e',
    marginRight: CARD_GAP,
  },
  avatarWrap: {
    width: CARD_WIDTH - 24,
    height: CARD_WIDTH - 24,
    borderRadius: 10,
    borderWidth: 0.5,
    overflow: 'hidden',
    backgroundColor: '#222',
  },
  avatar: { width: '100%', height: '100%' },
  avatarFallback: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarFallbackText: { fontSize: 28, fontWeight: '900' },
  charName: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.1,
    marginTop: 8,
    textAlign: 'center',
  },
  charRank: { fontSize: 10, fontWeight: '600', letterSpacing: 0.2, marginTop: 2, textAlign: 'center' },
  charRankEmpty: { fontSize: 10, color: '#666', fontWeight: '500', marginTop: 2 },

  footerWrap: { alignItems: 'center', paddingTop: 8, backgroundColor: '#0a0a0a' },
  loadMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
    marginVertical: 12,
  
  },
  loadMoreText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.3, marginRight: 6 ,  color: '#fff'},
  allLoaded: {
    fontSize: 11,
    color: '#666',
    fontWeight: '600',
    letterSpacing: 0.5,
    marginVertical: 12,
  },

  emptyWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 80,
  },
  emptyKanji: { fontSize: 52, fontWeight: '900', opacity: 0.15, marginBottom: 10 },
  emptyText: { fontSize: 14, color: '#888', textAlign: 'center' },
});