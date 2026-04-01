import { createStackNavigator } from '@react-navigation/stack';
import VillageScreen from '../screen/VillageScreen';
import VillageDetailScreen from '../screen/VillageDetailScreen';
import { Village } from '../../types/Village'; 
import { ROUTES } from '../routes';

export type VillageStackParamList = {
  [ROUTES.VILLAGE_LIST]: undefined;
  [ROUTES.VILLAGE_DETAIL]: { village: Village };
};

const Stack = createStackNavigator<VillageStackParamList>();

export default function VillageStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.VILLAGE_LIST}         component={VillageScreen}       />
      <Stack.Screen name={ROUTES.VILLAGE_DETAIL} component={VillageDetailScreen} />
    </Stack.Navigator>
  );
}