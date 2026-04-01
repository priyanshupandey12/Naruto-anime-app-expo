export interface Character {
  id: number;
  name: string;
  images: string[];

  personal: {
    clan?: string;
    birthdate?: string;
    sex?: string;
    age?: Record<string, string>;
    height?: Record<string, string>;
    affiliation?: string[] | string;
    occupation?: string[] | string;
    bloodType?: string;
    status?: string;
    family?: Record<string, string>;
  };

  rank?: {
    ninjaRank?: Record<string, string>;
    ninjaRegistration?: string;
  };

  jutsu?: string[];
  natureType?: string[];
  tools?: string[];

  voiceActors?: {
    japanese?: string | string[];
    english?: string | string[];
  };

  debut?: {
    manga?: string;
    anime?: string;
    movie?: string;
    game?: string;
  };
}

export interface CharacterListResponse {
  characters: Character[];
  currentPage: number;
  pageSize: number;
  total: number;
}