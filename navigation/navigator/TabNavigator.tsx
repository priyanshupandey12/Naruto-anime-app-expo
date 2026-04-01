import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, StyleSheet, Platform, Pressable } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import CharactersStack from './CharacterStack';
import ProfileScreen from '../screen/ProfileDetailScreen';
import VillageStack from './VillageStack';
import ClanStack from './ClanStack';
import ExploreStack from './CollectionStack';
const Tab = createBottomTabNavigator();

type MaterialIconName = React.ComponentProps<typeof MaterialCommunityIcons>['name'];
type IoniconName = React.ComponentProps<typeof Ionicons>['name'];




const TAB_CONFIG: Record<string, { icon: string; lib: 'material' | 'ion'; label: string }> = {
  Characters: { icon: 'sword-cross',     lib: 'material', label: 'Characters' },
  Village: { icon: 'home-city', lib: 'material', label: 'Village' },
  Clans:      { icon: 'shield-half-full',lib: 'material', label: 'Clans'      },
  Profile:    { icon: 'person',          lib: 'ion',      label: 'Profile'    },
};

function TabIcon({ name, lib, color, size }: { name: string; lib: 'material' | 'ion'; color: string; size: number }) {
  if (lib === 'material') {
    return <MaterialCommunityIcons name={name as MaterialIconName} size={size} color={color} />;
  }
  return <Ionicons name={name as IoniconName} size={size} color={color} />;
}

function CustomTabBar({ state, descriptors, navigation }: any) {

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {state.routes.map((route: any, index: number) => {
          const isFocused = state.index === index;
          const isCenter = route.name === 'Explore';

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

   
          if (isCenter) {
            return (
              <View key={route.key} style={styles.fabWrapper}>
                <Pressable
                  onPress={onPress}
                  style={({ pressed }) => [styles.fab, pressed && styles.fabPressed]}
                >
                  <View style={styles.fabRing} />
                  <Ionicons name="compass" size={28} color="#fff" />
                </Pressable>
                <Text style={[styles.fabLabel, isFocused && styles.fabLabelActive]}>
                  Explore
                </Text>
              </View>
            );
          }

     
          const cfg = TAB_CONFIG[route.name];
          if (!cfg) return null;

          return (
            <Pressable
              key={route.key}
              onPress={onPress}
              style={({ pressed }) => [styles.tab, pressed && styles.tabPressed]}
            >
              <View style={[styles.iconWrap, isFocused && styles.iconWrapActive]}>
                {isFocused && <View style={styles.activeDot} />}
                <TabIcon
                  name={cfg.icon}
                  lib={cfg.lib}
                  size={22}
                  color={isFocused ? '#E65C00' : '#3a3a3a'}
                />
              </View>
              <Text style={[styles.label, isFocused && styles.labelActive]}>
                {cfg.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >

      <Tab.Screen name="Characters" component={CharactersStack} />
      <Tab.Screen name="Village"    component={VillageStack}    />

      <Tab.Screen name="Explore"    component={ExploreStack}   />

      <Tab.Screen name="Clans"      component={ClanStack}     />
      <Tab.Screen name="Profile"    component={ProfileScreen}   />

    </Tab.Navigator>
  );
}

const FAB_SIZE = 60;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#0a0a0a',
    borderTopWidth: 0.5,
    borderTopColor: '#1a1a1a',
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 20,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 64,
    paddingHorizontal: 4,
  },


  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
    gap: 3,
  },
  tabPressed: { opacity: 0.7 },
  iconWrap: {
    width: 42,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    position: 'relative',
  },
  iconWrapActive: {
    backgroundColor: 'rgba(230, 92, 0, 0.1)',
  },
  activeDot: {
    position: 'absolute',
    top: -8,
    width: 20,
    height: 2.5,
    backgroundColor: '#E65C00',
    borderRadius: 2,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    color: '#3a3a3a',
    letterSpacing: 0.4,
  },
  labelActive: { color: '#E65C00' },


  fabWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 4,
  },
  fab: {
    width: FAB_SIZE,
    height: FAB_SIZE,
    borderRadius: FAB_SIZE / 2,
    backgroundColor: '#E65C00',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -(FAB_SIZE / 2),
    borderWidth: 3,
    borderColor: '#0a0a0a',
    position: 'relative',
    shadowColor: '#E65C00',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 10,
  },
  fabPressed: {
    transform: [{ scale: 0.93 }],
    shadowOpacity: 0.2,
  },
  fabRing: {
    position: 'absolute',
    width: FAB_SIZE + 12,
    height: FAB_SIZE + 12,
    borderRadius: (FAB_SIZE + 12) / 2,
    borderWidth: 1,
    borderColor: 'rgba(230, 92, 0, 0.25)',
  },
  fabLabel: {
    fontSize: 10,
    fontWeight: '600',
    color: '#3a3a3a',
    letterSpacing: 0.4,
    marginTop: 3,
  },
  fabLabelActive: { color: '#E65C00' },
});