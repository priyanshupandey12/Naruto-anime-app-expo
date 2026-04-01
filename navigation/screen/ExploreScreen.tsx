import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  Platform,
  StatusBar,
  Dimensions,
} from 'react-native';


const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_GAP     = 10;
const CARD_PADDING = 16;
const CARD_WIDTH   = (SCREEN_WIDTH - CARD_PADDING * 2 - CARD_GAP) / 2;



interface CollectionConfig {
  id: string;
  title: string;
  subtitle: string;
  kanji: string;
  color: string;
  bg: string;
  tabTarget?: string;       
  endpoint?: string;          
  singularLabel?: string;      
}

const COLLECTIONS: CollectionConfig[] = [
  {
    id: 'characters',
    title: 'Characters',
    subtitle: 'All shinobi & civilians',
    kanji: '人',
    color: '#E65C00',
    bg: '#1a0e00',
    tabTarget: 'Characters',
  },
  {
    id: 'villages',
    title: 'Villages',
    subtitle: 'Hidden villages of the world',
    kanji: '里',
    color: '#10B981',
    bg: '#0a1a0a',
    tabTarget: 'Village',
  },
  {
    id: 'clans',
    title: 'Clans',
    subtitle: 'Bloodline & family clans',
    kanji: '族',
    color: '#C8B8FF',
    bg: '#100a1a',
    tabTarget: 'Clans',
  },
  {
    id: 'kekkei-genkai',
    title: 'Kekkei Genkai',
    subtitle: 'Inherited bloodline traits',
    kanji: '血',
    color: '#F43F5E',
    bg: '#1a0308',
    endpoint: 'kekkei-genkai',
    singularLabel: 'Ability',
  },
  {
    id: 'tailed-beasts',
    title: 'Tailed Beasts',
    subtitle: 'The nine great bijū',
    kanji: '獣',
    color: '#F59E0B',
    bg: '#1a1100',
    endpoint: 'tailed-beasts',
    singularLabel: 'Beast',
  },
  {
    id: 'teams',
    title: 'Teams',
    subtitle: 'Ninja squad formations',
    kanji: '班',
    color: '#38BDF8',
    bg: '#001520',
    endpoint: 'teams',
    singularLabel: 'Team',
  },
  {
    id: 'akatsuki',
    title: 'Akatsuki',
    subtitle: 'The criminal organisation',
    kanji: '暁',
    color: '#C084FC',
    bg: '#12001a',
    endpoint: 'akatsuki',
    singularLabel: 'Member',
  },
  {
    id: 'kara',
    title: 'Kara',
    subtitle: 'The inner & outer circle',
    kanji: '殻',
    color: '#64748B',
    bg: '#0d1015',
    endpoint: 'kara',
    singularLabel: 'Member',
  },
];


function CollectionCard({
  config,
  onPress,
}: {
  config: CollectionConfig;
  onPress: () => void;
}) {
  const isTabLink = !!config.tabTarget;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: config.bg, borderColor: config.color + '33' },
        pressed && styles.cardPressed,
      ]}
    >
   
      <Text style={[styles.cardWatermark, { color: config.color }]}>
        {config.kanji}
      </Text>

     


      <View style={[styles.kanjiPill, { backgroundColor: config.color + '22', borderColor: config.color + '44' }]}>
        <Text style={[styles.kanjiPillText, { color: config.color }]}>
          {config.kanji}
        </Text>
      </View>

      <Text style={styles.cardTitle} numberOfLines={1}>{config.title}</Text>
      <Text style={styles.cardSubtitle} numberOfLines={2}>{config.subtitle}</Text>
    </Pressable>
  );
}


export default function ExploreScreen({ navigation }: any) {

  function handlePress(config: CollectionConfig) {
    if (config.tabTarget) {

      navigation.navigate(config.tabTarget);
    } else if (config.endpoint) {

      navigation.navigate('CollectionListScreen', {
        endpoint:      config.endpoint,
        title:         config.title,
        singularLabel: config.singularLabel ?? 'Item',
        accentColor:   config.color,
        kanji:         config.kanji,
        bg:            config.bg,
      });
    }
  }

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0a0a" />

      <FlatList
        data={COLLECTIONS}
        keyExtractor={item => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}

        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerSup}>SHINOBI WORLD</Text>
            <Text style={styles.headerTitle}>Explore</Text>
            <Text style={styles.headerDesc}>
              Browse every collection in the Naruto universe.
            </Text>
          </View>
        }

        renderItem={({ item }) => (
          <CollectionCard config={item} onPress={() => handlePress(item)} />
        )}

        ListFooterComponent={<View style={{ height: 32 }} />}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0a0a0a',
  },

  listContent: {
    paddingHorizontal: CARD_PADDING,
  },

  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 28,
    paddingBottom: 24,
  },
  headerSup: {
    fontSize: 10,
    color: '#444',
    fontWeight: '700',
    letterSpacing: 1.8,
    marginBottom: 6,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.4,
    marginBottom: 6,
  },
  headerDesc: {
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
    lineHeight: 18,
  },

  row: {
    gap: CARD_GAP,
    marginBottom: CARD_GAP,
  },

  card: {
    width: CARD_WIDTH,
    minHeight: 140,
    borderRadius: 16,
    borderWidth: 0.5,
    padding: 14,
    overflow: 'hidden',
    position: 'relative',
    justifyContent: 'flex-end',
  },
  cardPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },


  cardWatermark: {
    position: 'absolute',
    top: -8,
    right: 4,
    fontSize: 80,
    fontWeight: '900',
    opacity: 0.07,
    lineHeight: 90,
  },

  cardBadge: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#ffffff08',
    alignItems: 'center',
    justifyContent: 'center',
  },

  kanjiPill: {
    alignSelf: 'flex-start',
    borderRadius: 10,
    borderWidth: 0.5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 10,
  },
  kanjiPillText: {
    fontSize: 15,
    fontWeight: '900',
  },

  cardTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: 0.2,
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 11,
    color: '#555',
    fontWeight: '500',
    lineHeight: 15,
  },
});