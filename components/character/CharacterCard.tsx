import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing } from '../../config/theme';
import { Character } from '../../types/Character';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const CARD_WIDTH  = SCREEN_WIDTH - spacing.base * 2;
const CARD_HEIGHT = CARD_WIDTH * 1.42; 




function getClanTheme(clan?: string | string[]) {
  const name = Array.isArray(clan) ? clan[0] : clan;
  if (!name) return colors.clanDefault;
  const key = Object.keys(colors.clan).find(k =>
    name.includes(k)
  ) as keyof typeof colors.clan | undefined;
  return key ? colors.clan[key] : colors.clanDefault;
}

function getRankColor(rank?: string | null): string {
  if (!rank) return colors.textFaint;
  const key = Object.keys(colors.rank).find(k =>
    rank.toLowerCase().includes(k.toLowerCase())
  ) as keyof typeof colors.rank | undefined;
  return key ? colors.rank[key] : colors.textFaint;
}

export function getClanLabel(clan?: string | string[]): string | null {
  if (!clan) return null;
  return Array.isArray(clan) ? clan[0] ?? null : clan;
}

export function getRankLabel(rank: Character['rank']): string | null {
  if (!rank?.ninjaRank) return null;
  const val = Object.values(rank.ninjaRank)[0];
  return typeof val === 'string' ? val : null;
}

function getFirstItem(val?: string | string[]): string {
  if (!val) return '—';
  return Array.isArray(val) ? val[0] ?? '—' : val;
}


const NATURE_COLORS: Record<string, string> = {
  Fire:      '#e8530a',
  Wind:      '#5cc8a8',
  Lightning: '#c9b820',
  Earth:     '#a87b4f',
  Water:     '#4a9eff',
  Yin:       '#8b6ccc',
  Yang:      '#d4a84b',
  Wood:      '#4caf6e',
  Ice:       '#88d4f0',
  Lava:      '#dd4422',
};

function getNatureColor(nature: string): string {
  const key = Object.keys(NATURE_COLORS).find(k =>
    nature.toLowerCase().includes(k.toLowerCase())
  );
  return key ? NATURE_COLORS[key] : '#888';
}


function NaturePill({ nature }: { nature: string }) {
  const color = getNatureColor(nature);
  const label = nature.split(':')[0].trim();
  return (
    <View style={[styles.naturePill, { borderColor: color + '50', backgroundColor: color + '15' }]}>
      <View style={[styles.natureDot, { backgroundColor: color }]} />
      <Text style={[styles.naturePillText, { color }]}>{label}</Text>
    </View>
  );
}


function VDivider() {
  return <View style={styles.vDivider} />;
}


function StatBlock({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statBlock}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}


interface CharacterCardProps {
  item: Character;
  onPress: () => void;
}

export function CharacterCard({ item, onPress }: CharacterCardProps) {
  const clan      = item.personal?.clan;
  const theme     = getClanTheme(clan);
  const rank      = getRankLabel(item.rank);
  const rankColor = getRankColor(rank);
  const clanLabel = getClanLabel(clan);
  const imageUri  = item.images?.[0];
  const natures   = item.natureType?.slice(0, 3) ?? [];
  const jutsuCount = item.jutsu?.length ?? 0;
  const kekkei = getFirstItem((item.personal as any)?.kekkeiGenkai);
  const affiliation = getFirstItem(item.personal?.affiliation);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderColor: theme.accent + '30' },
        pressed && styles.cardPressed,
      ]}
    >
   
      <Image
        source={{
          uri: imageUri || "https://via.placeholder.com/300x400?text=No+Image" ,
        }}
        style={styles.image}
        resizeMode="cover"
      />


    

   
      <LinearGradient
        colors={['transparent', 'rgba(0,0,0,0.55)', 'rgba(0,0,0,0.92)', '#050505']}
        locations={[0.3, 0.55, 0.78, 1]}
        style={StyleSheet.absoluteFill}
      />


   

   
      <Text style={[styles.watermark, { color: theme.accent }]}>
        {(Array.isArray(clan) ? clan[0] : clan)?.charAt(0) ?? '忍'}
      </Text>

   
      <View style={styles.bottomContent}>

   
        <Text style={styles.characterName} numberOfLines={1}>
          {item.name}
        </Text>

    
        {affiliation !== '—' && (
          <View style={styles.affiliationRow}>
            <MaterialCommunityIcons name="map-marker" size={11} color={theme.accent} />
            <Text style={styles.affiliationText}>{affiliation}</Text>
          </View>
        )}

   
        {natures.length > 0 && (
          <View style={styles.naturesRow}>
            {natures.map((n, i) => <NaturePill key={i} nature={n} />)}
          </View>
        )}


        {kekkei !== '—' && (
          <View style={[styles.kekkeiBar, { borderColor: theme.accent + '30', backgroundColor: theme.accent + '10' }]}>
            <MaterialCommunityIcons name="dna" size={12} color={theme.accent} />
            <Text style={[styles.kekkeiText, { color: theme.accent }]}>{kekkei}</Text>
          </View>
        )}

     
        <View style={[styles.statsBar, { borderColor: '#1c1c1c' }]}>
          <StatBlock
            value={jutsuCount > 0 ? String(Math.min(jutsuCount, 999)) : '—'}
            label="Jutsu"
          />
          <VDivider />
          <StatBlock
            value={rank ? rank.charAt(0).toUpperCase() : '—'}
            label="Rank"
          />
          <VDivider />
          <StatBlock
            value={natures.length > 0 ? String(natures.length) : '—'}
            label="Nature"
          />
          <VDivider />
          <StatBlock
            value={item.tools?.length ? String(item.tools.length) : '—'}
            label="Tools"
          />
        </View>
      </View>
    </Pressable>
  );
}


const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#050505',
    borderWidth: 0.5,
    alignSelf: 'center',
  },
  cardPressed: {
    opacity: 0.92,
    transform: [{ scale: 0.985 }],
  },

  image: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: CARD_HEIGHT * 0.28, 
    width: undefined,
    height: undefined,
  },

  topTint: {
    position: 'absolute',
    top: 0, left: 0, right: 0,
    height: 140,
  },


  topRow: {
    position: 'absolute',
    top: 18,
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    zIndex: 10,
  },
  clanBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 0.5,
  },
  clanDot: {
    width: 5,
    height: 5,
    borderRadius: 99,
  },
  clanBadgeText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  rankBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 0.5,
  },
  rankBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
  },


  watermark: {
    position: 'absolute',
    right: -8,
    top: CARD_HEIGHT * 0.28,
    fontSize: 120,
    fontWeight: '900',
    opacity: 0.05,
    zIndex: 0,
  },


  bottomContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 18,
    paddingBottom: 16,
    gap: 8,
    zIndex: 5,
  },
  characterName: {
    fontSize: 34,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  affiliationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: -2,
  },
  affiliationText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    fontWeight: '500',
  },


  naturesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  naturePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 20,
    borderWidth: 0.5,
  },
  natureDot: {
    width: 4,
    height: 4,
    borderRadius: 99,
  },
  naturePillText: {
    fontSize: 11,
    fontWeight: '700',
  },


  kekkeiBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 0.5,
    alignSelf: 'flex-start',
  },
  kekkeiText: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.2,
  },


  statsBar: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    paddingTop: 10,
    marginTop: 2,
  },
  statBlock: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
  },
  statLabel: {
    fontSize: 10,
    color: 'rgba(255,255,255,0.35)',
    fontWeight: '600',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  vDivider: {
    width: 0.5,
    backgroundColor: '#1e1e1e',
    alignSelf: 'stretch',
  },
});