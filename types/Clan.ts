

export interface Clan {
  id: number;
  name: string;
  characters: number[];
}

export interface ClanApiResponse {
  clans: Clan[];
  currentPage: number;
  pageSize: number;
  total: number;
}