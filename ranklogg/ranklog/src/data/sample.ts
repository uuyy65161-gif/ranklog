// Dados de exemplo. Quando a chave da Riot for aprovada, estes dados
// passam a vir do nosso servidor (que conversa com a API oficial).

export const player = {
  name: 'Jogador',
  tag: 'BR1',
  title: '[título do jogador]',
  rank: 'Ascendente 1',
  totalMatches: 1248,
  firstMatch: '2022-03-14',
  actMatches: 115,
  actName: '[nome do ato atual]'
}

export const agents = [
  { name: 'Jett', role: 'Duelista', matches: 312, kills: 4870 },
  { name: 'Reyna', role: 'Duelista', matches: 241, kills: 3512 },
  { name: 'Omen', role: 'Controlador', matches: 198, kills: 2287 },
  { name: 'Sova', role: 'Iniciador', matches: 156, kills: 1744 },
  { name: 'Killjoy', role: 'Sentinela', matches: 120, kills: 1312 },
  { name: 'Raze', role: 'Duelista', matches: 88, kills: 1190 },
  { name: 'Sage', role: 'Sentinela', matches: 74, kills: 633 },
  { name: 'Skye', role: 'Iniciador', matches: 59, kills: 541 }
]

// Pior agente: só entram agentes com pelo menos 3 partidas no mapa.
export const maps = [
  {
    name: 'Ascent',
    matches: 142,
    winRate: 61,
    worst: { agent: 'Reyna', winRate: 40, matches: 15 }
  },
  {
    name: 'Bind',
    matches: 131,
    winRate: 55,
    worst: { agent: 'Omen', winRate: 43, matches: 21 }
  },
  {
    name: 'Haven',
    matches: 127,
    winRate: 52,
    worst: { agent: 'Sova', winRate: 38, matches: 13 }
  },
  {
    name: 'Lotus',
    matches: 118,
    winRate: 49,
    worst: { agent: 'Jett', winRate: 42, matches: 19 }
  },
  {
    name: 'Sunset',
    matches: 104,
    winRate: 47,
    worst: { agent: 'Sage', winRate: 36, matches: 11 }
  },
  {
    name: 'Split',
    matches: 109,
    winRate: 45,
    worst: { agent: 'Killjoy', winRate: 33, matches: 9 }
  },
  {
    name: 'Breeze',
    matches: 96,
    winRate: 38,
    worst: { agent: 'Jett', winRate: 29, matches: 14 }
  }
]

export const aim = {
  head: 18,
  body: 72,
  legs: 10,
  hsTarget: 22,
  lastMatchesHs: [
    14, 21, 17, 12, 19, 23, 16, 15, 20, 18, 11, 22, 19, 17, 24, 16, 18, 21, 15,
    19
  ]
}

// Jogadores que usam o RankLog. Só aparecem na busca se o perfil for público.
export const appUsers = [
  {
    name: 'Jogador',
    tag: 'BR1',
    rank: 'Ascendente 1',
    hs: 18,
    kd: 1.12,
    mainAgent: 'Jett',
    isPublic: true
  },
  {
    name: 'Lua',
    tag: 'mira',
    rank: 'Diamante 3',
    hs: 24,
    kd: 1.31,
    mainAgent: 'Sova',
    isPublic: true
  },
  {
    name: 'Torres',
    tag: '777',
    rank: 'Platina 2',
    hs: 16,
    kd: 0.98,
    mainAgent: 'Omen',
    isPublic: true
  },
  {
    name: 'Nina',
    tag: 'BR2',
    rank: 'Imortal 1',
    hs: 27,
    kd: 1.45,
    mainAgent: 'Reyna',
    isPublic: true
  },
  {
    name: 'Kaio',
    tag: 'zzz',
    rank: 'Ouro 3',
    hs: 14,
    kd: 0.91,
    mainAgent: 'Killjoy',
    isPublic: false
  }
]

// Ranking oficial (val-ranked-v1). Só tem Imortal e Radiante.
// Pode aparecer qualquer jogador, mesmo quem não usa o RankLog.
export const leaderboardActs = ['Ato atual', 'Ato anterior', 'Dois atos atrás']

export const leaderboard = [
  { pos: 1, name: 'Falcão', tag: 'one', rr: 1042, wins: 312, tier: 'Radiante' },
  { pos: 2, name: 'Sombra', tag: 'gg', rr: 998, wins: 287, tier: 'Radiante' },
  { pos: 3, name: 'Kenji', tag: 'BR', rr: 975, wins: 301, tier: 'Radiante' },
  { pos: 4, name: 'Vento', tag: 'sul', rr: 940, wins: 266, tier: 'Radiante' },
  { pos: 5, name: 'Mira', tag: 'top', rr: 921, wins: 254, tier: 'Radiante' },
  { pos: 6, name: 'Caju', tag: 'nrd', rr: 889, wins: 240, tier: 'Imortal 3' },
  { pos: 7, name: 'Pixel', tag: '404', rr: 860, wins: 231, tier: 'Imortal 3' },
  { pos: 8, name: 'Brisa', tag: 'mar', rr: 842, wins: 226, tier: 'Imortal 3' }
]

// Últimas partidas do jogador logado.
export const recentMatches = [
  {
    id: 'm1',
    map: 'Ascent',
    agent: 'Jett',
    result: 'Vitória',
    score: '13–9',
    kda: '22/14/5',
    when: 'há 2 horas'
  },
  {
    id: 'm2',
    map: 'Bind',
    agent: 'Omen',
    result: 'Derrota',
    score: '10–13',
    kda: '15/17/8',
    when: 'ontem'
  },
  {
    id: 'm3',
    map: 'Haven',
    agent: 'Sova',
    result: 'Vitória',
    score: '13–11',
    kda: '18/15/12',
    when: 'ontem'
  }
]

// Placar depois da partida.
// linked = usa o RankLog; blocked = bloqueou o perfil.
// Ranque e estatísticas só aparecem se linked && !blocked.
export const matchDetail = {
  id: 'm1',
  map: 'Ascent',
  mode: 'Competitivo',
  score: { ally: 13, enemy: 9 },
  ally: [
    {
      name: 'Jogador',
      tag: 'BR1',
      agent: 'Jett',
      linked: true,
      blocked: false,
      rank: 'Ascendente 1',
      kda: '22/14/5',
      hs: 21
    },
    {
      name: 'Lua',
      tag: 'mira',
      agent: 'Sova',
      linked: true,
      blocked: false,
      rank: 'Diamante 3',
      kda: '17/12/9',
      hs: 26
    },
    {
      name: '',
      tag: '',
      agent: 'Omen',
      linked: false,
      blocked: false,
      rank: '',
      kda: '',
      hs: 0
    },
    {
      name: 'Kaio',
      tag: 'zzz',
      agent: 'Killjoy',
      linked: true,
      blocked: true,
      rank: '',
      kda: '',
      hs: 0
    },
    {
      name: '',
      tag: '',
      agent: 'Sage',
      linked: false,
      blocked: false,
      rank: '',
      kda: '',
      hs: 0
    }
  ],
  enemy: [
    {
      name: 'Torres',
      tag: '777',
      agent: 'Reyna',
      linked: true,
      blocked: false,
      rank: 'Platina 2',
      kda: '19/18/3',
      hs: 17
    },
    {
      name: '',
      tag: '',
      agent: 'Raze',
      linked: false,
      blocked: false,
      rank: '',
      kda: '',
      hs: 0
    },
    {
      name: '',
      tag: '',
      agent: 'Skye',
      linked: false,
      blocked: false,
      rank: '',
      kda: '',
      hs: 0
    },
    {
      name: '',
      tag: '',
      agent: 'Cypher',
      linked: false,
      blocked: false,
      rank: '',
      kda: '',
      hs: 0
    },
    {
      name: '',
      tag: '',
      agent: 'Brimstone',
      linked: false,
      blocked: false,
      rank: '',
      kda: '',
      hs: 0
    }
  ]
}

export const defaultSettings = {
  profilePublic: true,
  dpi: '800',
  sens: '0.35',
  zoom: '1.00',
  hz: '1000',
  crosshairs: [
    { id: 1, name: 'Principal', code: '0;P;c;5;h;0;0l;4;0o;2;0a;1;0f;0;1b;0' },
    { id: 2, name: 'Ponto pequeno', code: '0;P;c;1;h;0;d;1;z;3;0b;0;1b;0' }
  ]
}
