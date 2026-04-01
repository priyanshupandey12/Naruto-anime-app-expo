import { createStackNavigator } from '@react-navigation/stack';
import ExploreScreen from '../screen/ExploreScreen';
import CollectionListScreen from '../screen/CollectionListScreen';
import CollectionDetailScreen from '../screen/CollectionDetailScreen';
import { ROUTES } from '../routes';

export interface CollectionParams {
  endpoint:      string;
  title:         string;
  singularLabel: string;
  accentColor:   string;
  kanji:         string;
  bg:            string;
}

export interface CollectionItem {
  id:          number;
  name:        string;
  characters?: number[];
  members?:    number[];
}

export type ExploreStackParamList = {
  [ROUTES.EXPLORE_HUB]:       undefined;
  [ROUTES.COLLECTION_LIST]:   CollectionParams;
  [ROUTES.COLLECTION_DETAIL]: CollectionParams & { item: CollectionItem };
};

const Stack = createStackNavigator<ExploreStackParamList>();

export default function ExploreStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.EXPLORE_HUB}      component={ExploreScreen}          />
      <Stack.Screen name={ROUTES.COLLECTION_LIST}   component={CollectionListScreen}   />
      <Stack.Screen name={ROUTES.COLLECTION_DETAIL} component={CollectionDetailScreen} />
    </Stack.Navigator>
  );
}