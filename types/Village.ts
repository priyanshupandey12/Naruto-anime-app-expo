interface Village {
  id: number;
  name: string;
  characters: number[];
}

interface VillageApiResponse {
  villages: Village[];
  currentPage: number;
  pageSize: number;
  total: number;
}


interface Character {
  id: number;
  name: string;
  images: string[];
  rank?: {
    ninjaRank?: Record<string, string>;
  };
  jutsu?: string[];
  personal?: {
    clan?: string;
  };
}

export { Village, VillageApiResponse , Character };