import {
  View,
  Text,
  FlatList,
  StatusBar,
  StyleSheet,
  Pressable,
  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useCharacters } from '../../Naruto/hooks/useCharacter';
import { CharacterCard, getRankLabel } from '../../components/character/CharacterCard';
import { FilterPills, Filter } from '../../components/character/FilterPills';
import { LoadingView } from '../../components/comman/LoadingView';
import { ErrorView } from '../../components/comman/ErrorView';
import { SearchBar } from '../../components/comman/SearchBar';
import { colors, spacing, radius, fontSize, layout } from '../../config/theme';
import { ROUTES } from '../routes';

const { width } = Dimensions.get('window');

export default function CharactersScreen({ navigation }: any) {
  const insets = useSafeAreaInsets();

  const [page, setPage]                   = useState(1);
  const [filter, setFilter]               = useState<Filter>('All');
  const [searchQuery, setSearchQuery]     = useState('');
  const [searchVisible, setSearchVisible] = useState(false);

  const { characters, loading, error } = useCharacters(page);

  const filtered = characters.filter(c => {
    const rankMatch =
      filter === 'All' ||
      (getRankLabel(c.rank)?.toLowerCase().includes(filter.toLowerCase()) ?? false);

    const searchMatch =
      searchQuery.trim() === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase());

    return rankMatch && searchMatch;
  });

  function handleSearchToggle() {
    setSearchVisible(v => !v);
    setSearchQuery('');
  }

  if (loading) return <LoadingView kanji="忍" message="Loading Shinobi..." />;
  if (error)   return <ErrorView message={error} />;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor={colors.bg} />

  
      <View>
        <View style={[styles.header, { paddingTop: insets.top + spacing.base }]}>
          <View>
            <Text style={styles.headerTitle}>Shinobi</Text>
          </View>

          <Pressable
            style={[styles.searchBtn, searchVisible && styles.searchBtnActive]}
            onPress={handleSearchToggle}
          >
            <Ionicons
              name={searchVisible ? 'close' : 'search'}
              size={18}
              color={colors.primary}
            />
          </Pressable>
        </View>

        {searchVisible && (
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search shinobi..."
          />
        )}

        <FilterPills active={filter} onChange={setFilter} />
      </View>

   
      <FlatList
        data={filtered}
        keyExtractor={item => String(item.id)}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToAlignment="center"
        decelerationRate="fast"
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <CharacterCard
              item={item}
              onPress={() =>
                navigation.navigate(ROUTES.CHARACTER_DETAIL, { character: item })
              }
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text style={styles.emptyText}>
              {searchQuery
                ? `No shinobi found for "${searchQuery}"`
                : 'No shinobi found'}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },

  cardWrapper: {
    width: width,
    paddingHorizontal: spacing.base,
    justifyContent: 'center',
  },

  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  emptyText: {
    color: colors.textFaint,
    fontSize: fontSize.body,
    marginTop: spacing.xl * 2,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.base,
    paddingBottom: spacing.base,
  },

  headerTitle: {
    fontSize: fontSize.xxl,
    fontWeight: '800',
    color: colors.textPrimary,
  },

  searchBtn: {
    width: layout.iconBtnSize,
    height: layout.iconBtnSize,
    borderRadius: radius.md,
    backgroundColor: 'rgba(230,92,0,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'rgba(230,92,0,0.3)',
  },

  searchBtnActive: {
    backgroundColor: 'rgba(230,92,0,0.25)',
    borderColor: 'rgba(230,92,0,0.6)',
  },
});