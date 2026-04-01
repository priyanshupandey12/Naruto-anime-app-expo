import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/Navigation';
import Svg, { Line, Circle } from 'react-native-svg';


const GOLD = '#d4a853';
const BG   = '#080808';
const CARD = '#0d0d0d';
const LINE = '#1c1c1c';

const USER = {
  name:    'Naruto Uzumaki',
  username:'@hokage_7th',
  rank:    'Hokage',
  joined:  'Since Year 65',
  id:      '07',
};

const STATS = [
  { label: 'Chakra',   value: 98 },
  { label: 'Ninjutsu', value: 95 },
  { label: 'Taijutsu', value: 82 },
  { label: 'Genjutsu', value: 44 },
  { label: 'Wisdom',   value: 70 },
  { label: 'Strength', value: 91 },
];

const FAVORITES = [
  { name: 'Naruto',  rank: 'Hokage',  initials: 'NA', accent: GOLD },
  { name: 'Sasuke',  rank: 'Avenger', initials: 'SA', accent: '#6b7cff' },
  { name: 'Kakashi', rank: 'Jonin',   initials: 'KA', accent: '#888888' },
  { name: 'Itachi',  rank: 'ANBU',    initials: 'IT', accent: '#c04040' },
];


function getStatColor(value: number) {
  if (value >= 90) return { fill: GOLD,     text: GOLD };
  if (value >= 60) return { fill: '#555555', text: '#3a3a3a' };
  return              { fill: '#282828',  text: '#2a2a2a' };
}

function HeroDecor() {
  return (
    <Svg style={StyleSheet.absoluteFill} viewBox="0 0 320 210" preserveAspectRatio="none">
      <Line x1="0"   y1="42"  x2="320" y2="42"  stroke="#1a1a1a" strokeWidth="0.5" />
      <Line x1="0"   y1="84"  x2="320" y2="84"  stroke="#1a1a1a" strokeWidth="0.5" />
      <Line x1="0"   y1="126" x2="320" y2="126" stroke="#1a1a1a" strokeWidth="0.5" />
      <Line x1="0"   y1="168" x2="320" y2="168" stroke="#1a1a1a" strokeWidth="0.5" />
      <Line x1="220" y1="0"   x2="320" y2="0"   stroke={GOLD}    strokeWidth="0.5" />
      <Line x1="272" y1="0"   x2="320" y2="0"   stroke={GOLD}    strokeWidth="1"   strokeOpacity="0.4" />
      <Circle cx="282" cy="62" r="62" fill="none" stroke="#1c1c1c" strokeWidth="0.5" />
      <Circle cx="282" cy="62" r="38" fill="none" stroke="#1c1c1c" strokeWidth="0.5" />
    </Svg>
  );
}

function SectionHead({ title }: { title: string }) {
  return (
    <View style={styles.sectionHead}>
      <View style={styles.sectionLine} />
      <Text style={styles.sectionTitle}>{title.toUpperCase()}</Text>
    </View>
  );
}

function StatRow({ label, value }: (typeof STATS)[0]) {
  const s = getStatColor(value);
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <View style={styles.statTrack}>
        <View style={[styles.statFill, { width: `${value}%` as any, backgroundColor: s.fill }]} />
      </View>
      <Text style={[styles.statValue, { color: s.text }]}>{value}</Text>
    </View>
  );
}

function FavCard({ name, rank, initials, accent }: (typeof FAVORITES)[0]) {
  return (
    <View style={styles.favCard}>
      <View style={[styles.favAccentLine, { backgroundColor: accent }]} />
      <View style={styles.favAvatarBox}>
        <Text style={styles.favInitials}>{initials}</Text>
      </View>
      <Text style={styles.favName}>{name}</Text>
      <Text style={styles.favRank}>{rank}</Text>
    </View>
  );
}


export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  type NavigationProp = StackNavigationProp<RootStackParamList>;
  const navigation = useNavigation<NavigationProp>();

  const handleLogout = () => {
    Alert.alert(
      'Leaving the village?',
      'Are you sure you want to log out, shinobi?',
      [
        { text: 'Stay', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () =>
            navigation.reset({ index: 0, routes: [{ name: 'Landing' }] }),
        },
      ],
    );
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        <View style={styles.hero}>
          <HeroDecor />

      
          <Text style={styles.ghostNumber}>{USER.id}</Text>

      

       
          <View style={styles.avatarRow}>
            <View style={styles.avatarWrap}>
              <View style={styles.bracketTL} />
              <View style={styles.bracketBR} />
              <View style={styles.avatarBox}>
                <Text style={styles.avatarEmoji}>🍥</Text>
              </View>
            </View>

            <View style={styles.heroText}>
              <Text style={styles.heroName}>{USER.name}</Text>
              <Text style={styles.heroHandle}>{USER.username}</Text>
              <View style={styles.heroMeta}>
                <View style={styles.rankChip}>
                  <Text style={styles.rankChipText}>{USER.rank.toUpperCase()}</Text>
                </View>
                <View style={styles.metaDot} />
                <Text style={styles.metaTxt}>{USER.joined}</Text>
              </View>
            </View>
          </View>
        </View>

 
        <View style={styles.section}>
          <SectionHead title="Ninja Stats" />
          <View style={styles.statsBlock}>
            {STATS.map((s) => (
              <StatRow key={s.label} {...s} />
            ))}
          </View>
        </View>

    
        <View style={styles.section}>
          <SectionHead title="Favourite Characters" />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.favRow}
          >
            {FAVORITES.map((f) => (
              <FavCard key={f.name} {...f} />
            ))}
          </ScrollView>
        </View>

    
        <View style={[styles.section, { marginBottom: 36 }]}>
          <Pressable
            style={({ pressed }) => [
              styles.logoutBtn,
              pressed && styles.logoutBtnPressed,
            ]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={14} color="#2a2a2a" />
            <Text style={styles.logoutText}>Leave the Village</Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}


const AVATAR_SIZE = 58;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },


  hero: {
    height: 210,
    backgroundColor: CARD,
    borderBottomWidth: 0.5,
    borderBottomColor: LINE,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    paddingHorizontal: 18,
    paddingBottom: 18,
  },
  ghostNumber: {
    position: 'absolute',
    top: 4,
    left: 14,
    fontSize: 110,
    fontWeight: '700',
    color: '#ffffff',
    opacity: 0.03,
    letterSpacing: -6,
  },
  idTag: {
    position: 'absolute',
    top: 14,
    right: 14,
    borderWidth: 0.5,
    borderColor: GOLD,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    backgroundColor: 'rgba(212,168,83,0.06)',
  },
  idTagText: {
    fontSize: 9,
    fontWeight: '600',
    color: GOLD,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },


  avatarRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 14,
    zIndex: 1,
  },
  avatarWrap: {
    position: 'relative',
    width: AVATAR_SIZE + 8,
    height: AVATAR_SIZE + 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bracketTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 10,
    height: 10,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderColor: GOLD,
  },
  bracketBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 10,
    height: 10,
    borderBottomWidth: 1,
    borderRightWidth: 1,
    borderColor: GOLD,
  },
  avatarBox: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: 4,
    backgroundColor: '#1a1a1a',
    borderWidth: 0.5,
    borderColor: '#2a2a2a',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarEmoji: { fontSize: 26 },


  heroText: { flex: 1, gap: 3 },
  heroName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#f0f0f0',
    letterSpacing: 0.2,
  },
  heroHandle: {
    fontSize: 11,
    color: '#3a3a3a',
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  rankChip: {
    borderWidth: 0.5,
    borderColor: 'rgba(212,168,83,0.25)',
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 2,
    backgroundColor: 'rgba(212,168,83,0.08)',
  },
  rankChipText: {
    fontSize: 9,
    fontWeight: '600',
    color: GOLD,
    letterSpacing: 1.5,
  },
  metaDot: {
    width: 2,
    height: 2,
    borderRadius: 1,
    backgroundColor: '#333',
  },
  metaTxt: {
    fontSize: 10,
    color: '#3a3a3a',
  },


  section: {
    marginTop: 22,
    paddingHorizontal: 18,
    gap: 14,
  },
  sectionHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionLine: {
    width: 16,
    height: 1,
    backgroundColor: GOLD,
  },
  sectionTitle: {
    fontSize: 9,
    fontWeight: '600',
    color: '#444444',
    letterSpacing: 2,
  },


  statsBlock: { gap: 12 },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  statLabel: {
    width: 62,
    fontSize: 11,
    fontWeight: '500',
    color: '#3a3a3a',
  },
  statTrack: {
    flex: 1,
    height: 3,
    backgroundColor: '#141414',
    overflow: 'hidden',
  },
  statFill: {
    height: '100%',
  },
  statValue: {
    width: 22,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'right',
  },


  favRow: { gap: 8, paddingVertical: 2 },
  favCard: {
    width: 80,
    backgroundColor: CARD,
    borderWidth: 0.5,
    borderColor: LINE,
    borderRadius: 6,
    alignItems: 'center',
    paddingBottom: 14,
    paddingHorizontal: 6,
    gap: 6,
    overflow: 'hidden',
  },
  favAccentLine: {
    width: '100%',
    height: 1,
    marginBottom: 10,
  },
  favAvatarBox: {
    width: 40,
    height: 40,
    borderRadius: 3,
    backgroundColor: '#141414',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favInitials: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555555',
  },
  favName: {
    fontSize: 10,
    fontWeight: '600',
    color: '#aaaaaa',
    textAlign: 'center',
    letterSpacing: 0.3,
  },
  favRank: {
    fontSize: 9,
    color: '#2e2e2e',
    textAlign: 'center',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },


  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 4,
    borderWidth: 0.5,
    borderColor: '#1a1a1a',
    backgroundColor: CARD,
  },
  logoutBtnPressed: { backgroundColor: '#111111' },
  logoutText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#2a2a2a',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
});