export const ROUTES = {

  // Root
  LANDING: 'Landing',
  HOME: 'Home',

  // Characters
  CHARACTERS_LIST: 'CharactersList',
  CHARACTER_DETAIL: 'CharacterDetail',

  // Clans  
  CLAN_LIST: 'ClansList',
  CLAN_DETAIL: 'ClanDetail',

  // Villages
  VILLAGE_LIST: 'VillagesList',
  VILLAGE_DETAIL: 'VillageDetailScreen',

  // Collections
  COLLECTION_LIST: 'CollectionListScreen',
  COLLECTION_DETAIL: 'CollectionDetailScreen',

  // Explore & Profile
  EXPLORE_HUB: 'Explore',
  PROFILE_DETAIL: 'ProfileDetail',

} as const;

export type RouteKeys = typeof ROUTES[keyof typeof ROUTES];