import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Image,
  Platform,
  StatusBar,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useState, useCallback, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Village, Character } from '../../types/Village';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;



const VILLAGE_THEME = {
  Konohagakure: { kanji: '木', color: '#10B981', sub: 'Hidden Leaf Village' },
  Kirigakure:   { kanji: '霧', color: '#2F7FBF', sub: 'Hidden Mist Village' },
};

const DEFAULT_THEME = { kanji: '里', color: '#E65C00', sub: 'Hidden Village' };

function getTheme(name: string) {
  const key = Object.keys(VILLAGE_THEME).find(k => name.includes(k));
  return key ? VILLAGE_THEME[key] : DEFAULT_THEME;
}

const PAGE_SIZE = 10;



function CharacterCard({ character, accentColor }: any) {
  const avatar = character.images?.[0];

  return (
    <Pressable
      style={({ pressed }) => [
        styles.gridCard,
        pressed && { transform: [{ scale: 0.96 }] },
      ]}
    >
      <View style={styles.gridImageWrap}>
        {avatar ? (
          <Image source={{ uri: avatar }} style={styles.gridImage} />
        ) : (
          <View style={[styles.gridFallback, { backgroundColor: accentColor + '22' }]}>
            <Text style={[styles.gridFallbackText, { color: accentColor }]}>
              {character.name.charAt(0)}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.gridName} numberOfLines={1}>
        {character.name}
      </Text>
    </Pressable>
  );
}

/* ------------------ SCREEN ------------------ */

export default function VillageDetailScreen({ route, navigation }: any) {
  const village: Village = route.params.village;
  const theme = getTheme(village.name);

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialising, setInitialising] = useState(true);
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);

  const totalIds = village.characters.length;
  const hasMore = page * PAGE_SIZE < totalIds;

  const loadPage = useCallback(async (pageIndex: number) => {
    if (loading) return;

    setLoading(true);

    const start = pageIndex * PAGE_SIZE;
    const slice = village.characters.slice(start, start + PAGE_SIZE);

    const results = await Promise.allSettled(
      slice.map(id =>
        fetch(`https://dattebayo-api.onrender.com/characters/${id}`)
          .then(r => r.json())
      )
    );

    const loaded = results
      .filter(r => r.status === 'fulfilled')
      .map((r: any) => r.value);

    setCharacters(prev => [...prev, ...loaded]);

    pageRef.current = pageIndex + 1;
    setPage(pageIndex + 1);

    setLoading(false);
    setInitialising(false);
  }, [loading, village.characters]);

  useState(() => {
    loadPage(0);
  });

  /* ------------------ HEADER ------------------ */

  const ListHeader = (
    <View>
      {/* Back */}
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </Pressable>
      </View>

      {/* HERO */}
      <View style={styles.hero}>
        <Text style={[styles.heroKanji, { color: theme.color }]}>
          {theme.kanji}
        </Text>

        <Text style={styles.heroName}>{village.name}</Text>

        <Text style={styles.heroSub}>{theme.sub}</Text>

        <Text style={[styles.heroCount, { color: theme.color }]}>
          {totalIds} Shinobi
        </Text>
      </View>
    </View>
  );

  /* ------------------ FOOTER ------------------ */

  const ListFooter = (
    <View style={{ alignItems: 'center', padding: 20 }}>
      {loading && <ActivityIndicator color={theme.color} />}

      {!loading && hasMore && (
        <Pressable onPress={() => loadPage(pageRef.current)}>
          <Text style={{ color: theme.color }}>
            Load more ({totalIds - characters.length})
          </Text>
        </Pressable>
      )}
    </View>
  );

  /* ------------------ RENDER ------------------ */

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" />

      <FlatList
        data={characters}
        keyExtractor={item => String(item.id)}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ padding: 16 }}
        ListHeaderComponent={ListHeader}
        ListFooterComponent={ListFooter}
        renderItem={({ item }) => (
          <CharacterCard character={item} accentColor={theme.color} />
        )}
      />
    </View>
  );
}

/* ------------------ STYLES ------------------ */

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },

  topBar: {
    paddingTop: Platform.OS === 'ios' ? 60 : 30,
    paddingHorizontal: 16,
  },

  hero: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },

  heroKanji: {
    fontSize: 40,
    fontWeight: '900',
  },

  heroName: {
    fontSize: 24,
    color: '#fff',
    fontWeight: '800',
    marginTop: 6,
  },

  heroSub: {
    color: '#666',
    marginTop: 2,
  },

  heroCount: {
    marginTop: 8,
    fontWeight: '700',
  },

  /* GRID */
  gridCard: {
    width: CARD_WIDTH,
    backgroundColor: '#111',
    borderRadius: 16,
    padding: 10,
    marginBottom: 16,
  },

  gridImageWrap: {
    width: '100%',
    height: 110,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 8,
  },

  gridImage: {
    width: '100%',
    height: '100%',
  },

  gridFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  gridFallbackText: {
    fontSize: 22,
    fontWeight: '900',
  },

  gridName: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});