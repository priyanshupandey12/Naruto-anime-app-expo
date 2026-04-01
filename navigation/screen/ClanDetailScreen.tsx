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
import { API_BASE_URL } from '../../config/constant';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2;

interface Clan {
  id: number;
  name: string;
  characters: number[];
}

interface Character {
  id: number;
  name: string;
  images: string[];
}



const CLAN_THEME: Record<string, { kanji: string; color: string; bg: string }> = {
  Uchiha:     { kanji: '写', color: '#E84040', bg: '#1a0505' },
  Hyūga:      { kanji: '日', color: '#C8B8FF', bg: '#100a1a' },
  Hyuga:      { kanji: '日', color: '#C8B8FF', bg: '#100a1a' },
  Uzumaki:    { kanji: '渦', color: '#E65C00', bg: '#1a0e00' },
  Senju:      { kanji: '千', color: '#10B981', bg: '#0a1a0a' },
  Nara:       { kanji: '奈', color: '#4A9B7A', bg: '#0a1510' },
  Akimichi:   { kanji: '秋', color: '#D4A017', bg: '#1a1200' },
  Yamanaka:   { kanji: '山', color: '#A78BFA', bg: '#0f0a1a' },
  Aburame:    { kanji: '油', color: '#8BAF5A', bg: '#0f1a05' },
  Inuzuka:    { kanji: '犬', color: '#D97B3A', bg: '#1a0e05' },
  Hatake:     { kanji: '畠', color: '#9CA3AF', bg: '#111418' },
  Hōzuki:     { kanji: '鬼', color: '#38BDF8', bg: '#001520' },
  Hozuki:     { kanji: '鬼', color: '#38BDF8', bg: '#001520' },
  Sarutobi:   { kanji: '猿', color: '#F59E0B', bg: '#1a1200' },
  Kaguya:     { kanji: '輝', color: '#F0ABFC', bg: '#150a1a' },
  Otsutsuki:  { kanji: '大', color: '#C7D2FE', bg: '#0d0f20' },
  Funato:     { kanji: '船', color: '#2F7FBF', bg: '#00101a' },
  Iburi:      { kanji: '伊', color: '#94A3B8', bg: '#0f1215' },
  Hoshigaki:  { kanji: '干', color: '#1DB8A0', bg: '#001a15' },
  Chinoike:   { kanji: '血', color: '#DC2626', bg: '#1a0303' },
  Fūma:       { kanji: '風', color: '#64748B', bg: '#0d1015' },
  Izuno:      { kanji: '泉', color: '#22D3EE', bg: '#001820' },
};

const DEFAULT_THEME = { kanji: '族', color: '#888' };

function getClanTheme(name: string) {
  for (const key in CLAN_THEME) {
    if (name.includes(key)) {
      return CLAN_THEME[key];
    }
  }
  return DEFAULT_THEME;
}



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



export default function ClanDetailScreen({ route, navigation }: any) {
  const clan: Clan = route.params.clan;
  const theme = getClanTheme(clan.name);

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [initialising, setInitialising] = useState(true);
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);

  const PAGE_SIZE = 10;
  const totalIds = clan.characters.length;
  const hasMore = page * PAGE_SIZE < totalIds;

  const loadPage = useCallback(async (pageIndex: number) => {
    if (loading) return;

    setLoading(true);

    const start = pageIndex * PAGE_SIZE;
    const slice = clan.characters.slice(start, start + PAGE_SIZE);

    const results = await Promise.allSettled(
      slice.map(id =>
        fetch(`${API_BASE_URL}/characters/${id}`)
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
  }, [loading, clan.characters]);

  useState(() => {
    loadPage(0);
  });



  const ListHeader = (
    <View>
      <View style={styles.topBar}>
        <Pressable onPress={() => navigation.goBack()}>
          <Ionicons name="chevron-back" size={22} color="#fff" />
        </Pressable>
      </View>

      <View style={styles.hero}>
        <Text style={[styles.heroKanji, { color: theme.color }]}>
          {theme.kanji}
        </Text>

        <Text style={styles.heroName}>{clan.name}</Text>

        <Text style={[styles.heroCount, { color: theme.color }]}>
          {totalIds} Members
        </Text>
      </View>
    </View>
  );

 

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

  heroCount: {
    marginTop: 8,
    fontWeight: '700',
  },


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