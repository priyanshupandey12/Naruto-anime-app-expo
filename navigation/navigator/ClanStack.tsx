import { createStackNavigator } from '@react-navigation/stack';
import ClanScreen from '../screen/ClanScreen';
import ClanDetailScreen from '../screen/ClanDetailScreen';

interface Clan {
  id: number;
  name: string;
  characters: number[];
}

export type ClanStackParamList = {
  ClanList:         undefined;
  ClanDetailScreen: { clan: Clan };
};

const Stack = createStackNavigator<ClanStackParamList>();

export default function ClanStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="ClanList"         component={ClanScreen}       />
      <Stack.Screen name="ClanDetailScreen" component={ClanDetailScreen} />
    </Stack.Navigator>
  );
}