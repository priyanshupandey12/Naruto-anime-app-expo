import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  Dimensions,
} from 'react-native';
import { useState } from 'react';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radius, fontSize } from '../../config/theme';
import { Character } from '../../types/Character';
import { toStringVal, capitalize } from '../../utils/Helper';

const { height } = Dimensions.get('window');
const SHEET_HEIGHT = height * 0.52;


type Tab = 'Info' | 'Jutsu' | 'Family' | 'Debut';
const TABS: Tab[] = ['Info', 'Jutsu', 'Family', 'Debut'];


function getClanAccent(clan?: string | string[]): string {
  const name = Array.isArray(clan) ? clan[0] : clan;
  if (!name) return colors.primary;
  const key = Object.keys(colors.clan).find(k =>
    name.includes(k)
  ) as keyof typeof colors.clan | undefined;
  return key ? colors.clan[key].accent : colors.primary;
}



const NATURE_COLORS: Record<string, string> = {
  Fire: '#e8530a', Wind: '#5cc8a8', Lightning: '#c9b820',
  Earth: '#a87b4f', Water: '#4a9eff', Yin: '#8b6ccc',
  Yang: '#d4a84b', Wood: '#4caf6e', Ice: '#88d4f0', Lava: '#dd4422',
};

function getNColor(nature: string): string {
  const key = Object.keys(NATURE_COLORS).find(k =>
    nature.toLowerCase().includes(k.toLowerCase())
  );
  return key ? NATURE_COLORS[key] : '#888';
}


function StatRow({ label, value }: { label: string; value?: string | null }) {
  if (!value) return null;
  return (
    <View style={styles.statRow}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );
}

function SectionLabel({ text }: { text: string }) {
  return <Text style={styles.sectionLabel}>{text}</Text>;
}

function NaturePill({ nature }: { nature: string }) {
  const color = getNColor(nature);
  const label = nature.split(':')[0].trim();
  return (
    <View style={[styles.pill, { backgroundColor: color + '18', borderColor: color + '44' }]}>
      <View style={[styles.pillDot, { backgroundColor: color }]} />
      <Text style={[styles.pillText, { color }]}>{label}</Text>
    </View>
  );
}

function TagBadge({ label, accent }: { label: string; accent: string }) {
  return (
    <View style={[styles.pill, { backgroundColor: accent + '14', borderColor: accent + '44' }]}>
      <Text style={[styles.pillText, { color: accent }]}>{label}</Text>
    </View>
  );
}

function JutsuItem({ name, accent }: { name: string; accent: string }) {
  return (
    <View style={styles.jutsuItem}>
      <View style={[styles.jutsuDot, { backgroundColor: accent }]} />
      <Text style={styles.jutsuText}>{name}</Text>
    </View>
  );
}


function InfoPanel({ character, accent }: { character: Character; accent: string }) {
  const p = character.personal ?? {};
  const natures = character.natureType ?? [];
  return (
    <View style={styles.panel}>


      {natures.length > 0 && (
        <View style={styles.panelBlock}>
          <SectionLabel text="NATURE TYPES" />
          <View style={styles.pillRow}>
            {natures.map((n, i) => <NaturePill key={i} nature={n} />)}
          </View>
        </View>
      )}

      <StatRow label="Birthdate"   value={toStringVal(p.birthdate)} />
      <StatRow label="Age"         value={toStringVal(p.age)} />
      <StatRow label="Height"      value={toStringVal(p.height)} />
      <StatRow label="Blood Type"  value={toStringVal(p.bloodType)} />
      <StatRow label="Affiliation" value={toStringVal(p.affiliation)} />
      <StatRow label="Occupation"  value={toStringVal(p.occupation)} />
      <StatRow label="Ninja Reg."  value={toStringVal(character.rank?.ninjaRegistration)} />
      {(p as any).kekkeiGenkai && (
        <View style={styles.panelBlock}>
          <SectionLabel text="KEKKEI GENKAI" />
          <View style={styles.pillRow}>
            {(Array.isArray((p as any).kekkeiGenkai)
              ? (p as any).kekkeiGenkai
              : [(p as any).kekkeiGenkai]
            ).map((kg: string, i: number) => (
              <TagBadge key={i} label={kg} accent={accent} />
            ))}
          </View>
        </View>
      )}
      {(character.voiceActors?.japanese || character.voiceActors?.english) && (
        <View style={styles.panelBlock}>
          <SectionLabel text="VOICE ACTORS" />
          <StatRow label="Japanese" value={toStringVal(Array.isArray(character.voiceActors?.japanese) ? character.voiceActors?.japanese[0] : character.voiceActors?.japanese)} />
          <StatRow label="English"  value={toStringVal(Array.isArray(character.voiceActors?.english) ? character.voiceActors?.english[0] : character.voiceActors?.english)} />
        </View>
      )}
    </View>
  );
}

function JutsuPanel({ character, accent }: { character: Character; accent: string }) {
  if (!character.jutsu?.length)
    return <View style={styles.emptyPanel}><Text style={styles.emptyText}>No jutsu recorded</Text></View>;
  return (
    <View style={styles.panel}>
      <Text style={styles.countLabel}>{character.jutsu.length} jutsu recorded</Text>
      {character.jutsu.map((j, i) => <JutsuItem key={i} name={j} accent={accent} />)}
      {character.tools && character.tools.length > 0 && (
        <View style={styles.panelBlock}>
          <SectionLabel text="TOOLS" />
          <View style={styles.pillRow}>
            {character.tools.map((t, i) => (
              <View key={i} style={styles.toolBadge}>
                <Text style={styles.toolText}>{t}</Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </View>
  );
}

function FamilyPanel({ character, accent }: { character: Character; accent: string }) {
  const family = (character as any).family ?? character.personal?.family ?? {};
  const entries = Object.entries(family);
  if (!entries.length)
    return <View style={styles.emptyPanel}><Text style={styles.emptyText}>No family data</Text></View>;
  return (
    <View style={styles.panel}>
      {entries.map(([relation, name], i) => (
        <View key={i} style={styles.statRow}>
          <Text style={styles.statLabel}>{capitalize(relation)}</Text>
          <Text style={[styles.statValue, { color: accent }]}>{String(name)}</Text>
        </View>
      ))}
    </View>
  );
}

function DebutPanel({ character }: { character: Character }) {
  const d = character.debut;
  if (!d)
    return <View style={styles.emptyPanel}><Text style={styles.emptyText}>No debut data</Text></View>;
  return (
    <View style={styles.panel}>
      <StatRow label="Manga" value={toStringVal(d.manga)} />
      <StatRow label="Anime" value={toStringVal(d.anime)} />
      <StatRow label="Movie" value={toStringVal(d.movie)} />
      <StatRow label="Game"  value={toStringVal(d.game)} />
    </View>
  );
}


export default function CharacterDetailScreen({ route, navigation }: any) {
  const { character } = route.params as { character: Character };
  const p = character.personal ?? {};
  const [activeTab, setActiveTab] = useState<Tab>('Info');
  const accent    = getClanAccent(p.clan);
  const imageUri  = character.images?.[0];



  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />


      <View style={StyleSheet.absoluteFill}>

        {imageUri ? (
          <Image
            source={{ uri: imageUri }}
            style={styles.bgImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.bgImage, styles.imageFallback]}>
            <MaterialCommunityIcons name="account" size={120} color="#1a1a1a" />
          </View>
        )}

    
        <LinearGradient
          colors={['rgba(0,0,0,0.38)', 'rgba(0,0,0,0.08)', 'transparent']}
          locations={[0, 0.30, 0.60]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={StyleSheet.absoluteFill}
        />


        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.72)', colors.bg]}
          locations={[0.42, 0.68, 0.86]}
          style={StyleSheet.absoluteFill}
        />


        <LinearGradient
          colors={[accent + '18', 'transparent']}
          locations={[0, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[StyleSheet.absoluteFill, { height: 200 }]}
        />
      </View>


      <Pressable
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
        hitSlop={12}
      >
        <Ionicons name="arrow-back" size={18} color={colors.textPrimary} />
      </Pressable>


      <View style={styles.identity}>
        <Text style={styles.bigName} numberOfLines={3}>
          {character.name}
        </Text>
      </View>

  
      <View style={styles.sheet}>
        <View style={styles.handle} />

     
        <View style={styles.tabBar}>
          {TABS.map(t => (
            <Pressable key={t} style={styles.tabItem} onPress={() => setActiveTab(t)}>
              <Text style={[styles.tabText, activeTab === t && { color: accent }]}>{t}</Text>
              {activeTab === t && (
                <View style={[styles.tabUnderline, { backgroundColor: accent }]} />
              )}
            </Pressable>
          ))}
        </View>


        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetScroll}
        >
          {activeTab === 'Info'   && <InfoPanel   character={character} accent={accent} />}
          {activeTab === 'Jutsu'  && <JutsuPanel  character={character} accent={accent} />}
          {activeTab === 'Family' && <FamilyPanel character={character} accent={accent} />}
          {activeTab === 'Debut'  && <DebutPanel  character={character} />}
          <View style={{ height: spacing.xl * 2 }} />
        </ScrollView>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },


  bgImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 470,
  },
  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0a0a0a',
  },


  backBtn: {
    position: 'absolute',
    top:  spacing.xl,
    left: spacing.base,
    zIndex: 20,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0.5,
    borderColor: 'rgba(255,255,255,0.1)',
  },


  identity: {
    position: 'absolute',
    top:  spacing.xl * 3,
    left: spacing.base,
    right: spacing.base,
    zIndex: 10,
  },
  bigName: {
    fontSize: 36,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -0.8,
    lineHeight: 40,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 8,
  },


  sheet: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    height: SHEET_HEIGHT,
    backgroundColor: colors.bg,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderTopWidth: 0.5,
    borderColor: '#1e1e1e',
    overflow: 'hidden',
  },
  handle: {
    width: 34,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#222',
    alignSelf: 'center',
    marginTop: spacing.sm + 2,
  },
  sheetNatures: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    paddingHorizontal: spacing.base,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xs,
    borderBottomWidth: 0.5,
    borderBottomColor: '#111',
  },


  tabBar: {
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderBottomColor: '#161616',
  },
  tabItem:      { flex: 1, alignItems: 'center', paddingVertical: spacing.md, position: 'relative' },
  tabText:      { fontSize: fontSize.md, fontWeight: '700', color: '#3a3a3a', letterSpacing: 0.3 },
  tabUnderline: { position: 'absolute', bottom: 0, left: '15%', right: '15%', height: 2, borderRadius: 2 },

  sheetScroll: { paddingBottom: spacing.xl },


  panel:      { paddingHorizontal: spacing.base, paddingTop: spacing.base },
  emptyPanel: { alignItems: 'center', paddingTop: 40 },
  emptyText:  { color: '#333', fontSize: fontSize.body },
  countLabel: { fontSize: fontSize.sm, color: '#333', fontWeight: '700', letterSpacing: 1, marginBottom: spacing.md, textTransform: 'uppercase' },
  panelBlock: { marginTop: spacing.md },

  statRow:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', paddingVertical: 9, borderBottomWidth: 0.5, borderBottomColor: '#111', gap: spacing.base },
  statLabel: { fontSize: fontSize.md, color: '#444', fontWeight: '600', letterSpacing: 0.3, flexShrink: 0, minWidth: 88 },
  statValue: { fontSize: fontSize.md, color: '#bbb', fontWeight: '500', flex: 1, textAlign: 'right' },

  sectionLabel: { fontSize: fontSize.xs, color: '#333', fontWeight: '700', letterSpacing: 1.2, marginBottom: spacing.sm },

  pillRow:  { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  pill:     { flexDirection: 'row', alignItems: 'center', gap: 4, borderWidth: 0.5, paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.full },
  pillDot:  { width: 4, height: 4, borderRadius: 99 },
  pillText: { fontSize: 11, fontWeight: '700' },

  jutsuItem: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, paddingVertical: spacing.sm - 2, borderBottomWidth: 0.5, borderBottomColor: '#111' },
  jutsuDot:  { width: 4, height: 4, borderRadius: 2, marginTop: 6, flexShrink: 0 },
  jutsuText: { color: '#777', fontSize: fontSize.md, flex: 1, lineHeight: 20 },

  toolBadge: { backgroundColor: '#111', borderWidth: 0.5, borderColor: '#1e1e1e', paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.sm },
  toolText:  { color: '#555', fontSize: fontSize.md },
});