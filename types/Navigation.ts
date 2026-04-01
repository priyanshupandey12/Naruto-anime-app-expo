import { Character } from '../Naruto/hooks/useCharacter';

export type RootStackParamList = {
  Landing: undefined;
  Home: undefined;
  CharacterDetail: { character: Character }; 
};