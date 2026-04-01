import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../../types/Navigation'
import TabNavigator from './TabNavigator';
import LandingScreen from '../screen/LandingScreen';
import { ROUTES } from '../routes';

const Stack = createStackNavigator<RootStackParamList>();

export default function RootNavigation() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.LANDING}
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen name={ROUTES.LANDING} component={LandingScreen} />
      <Stack.Screen name={ROUTES.HOME} component={TabNavigator} />
    </Stack.Navigator>
  );
}
