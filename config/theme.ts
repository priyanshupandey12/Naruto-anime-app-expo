
export const colors = {


  primary:      '#E65C00',  


  bg:           '#0a0a0a',   
  bgCard:       '#111111',   
  bgCardAlt:    '#0f0f0f',   
  bgInput:      '#141414',   
  bgSurface:    '#161616',   


  border:       '#222222',  
  borderSubtle: '#2a2a2a',   


  textPrimary:  '#ffffff',
  textMuted:    '#666666',
  textFaint:    '#555555',
  textDisabled: '#333333',
  textHint:     '#444444',   


  error:        '#ff4444',


  rank: {
    kage:   '#E65C00',
    anbu:   '#8B5CF6',
    jonin:  '#2F7FBF',
    chunin: '#10B981',
    genin:  '#6B6B6B',
  },


  clan: {
    Uchiha:  { bg: '#1a0000', accent: '#cc2222' },
    Uzumaki: { bg: '#2a0d00', accent: '#E65C00' },
    Senju:   { bg: '#0a1a0a', accent: '#10B981' },
    Hatake:  { bg: '#00101a', accent: '#2F7FBF' },
    Hyuga:   { bg: '#1a1a00', accent: '#d4b800' },
    Nara:    { bg: '#0d0d1a', accent: '#6B5CF6' },
  },
  clanDefault: { bg: '#111111', accent: '#555555' },

} as const;


export const spacing = {
  xs:   4,
  sm:   8,
  md:   12,
  base: 16,
  lg:   20,
  xl:   24,
  xxl:  32,
} as const;

export const radius = {
  sm:   6,
  md:   12,
  lg:   18,
  xl:   20,
  full: 99,
} as const;


export const fontSize = {
  xs:    10,
  sm:    11,
  md:    12,
  base:  13,
  body:  14,
  lg:    15,
  xl:    20,
  xxl:   28,
  hero:  48,
} as const;


export const layout = {
  cardBannerHeight: 170,
  searchBarHeight:  42,
  iconBtnSize:      38,
  pageNumSize:      44,
} as const;



