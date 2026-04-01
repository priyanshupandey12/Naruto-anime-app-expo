
import { createStackNavigator } from '@react-navigation/stack';
import CharactersScreen from '../screen/CharacterScreen';
import CharacterDetailScreen from '../screen/CharacterDetailScreen';
import { Character } from '../../types/Character';
import { ROUTES } from '../routes';


export type CharactersStackParamList = {
  [ROUTES.CHARACTERS_LIST]: undefined;
  [ROUTES.CHARACTER_DETAIL]: { character: Character };
};

const Stack = createStackNavigator<CharactersStackParamList>();

export default function CharactersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.CHARACTERS_LIST} component={CharactersScreen} />
      <Stack.Screen name={ROUTES.CHARACTER_DETAIL} component={CharacterDetailScreen} />
    </Stack.Navigator>
  );
}