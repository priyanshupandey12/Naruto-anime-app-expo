import { apiGet } from './client';
import { Character, CharacterListResponse} from '../types/Character';

export const getCharacters = (page = 1, limit = 20, signal?: AbortSignal) =>
  apiGet<CharacterListResponse>(
    `/characters?page=${page}&limit=${limit}`,
    signal
  );

export const getCharacterById = (id: number, signal?: AbortSignal) =>
  apiGet<Character>(`/characters/${id}`, signal);