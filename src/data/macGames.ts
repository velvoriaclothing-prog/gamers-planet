export type MacGameCategory =
  | 'Open World & GTA'
  | 'Action & Story'
  | 'Fighting & Sports'
  | 'Shooter & Survival';

export interface MacGameItem {
  id: string;
  title: string;
  category: MacGameCategory;
  coverImage: string;
  badgeText: string;
}

export const MAC_GAME_CATEGORIES: MacGameCategory[] = [
  'Open World & GTA',
  'Action & Story',
  'Fighting & Sports',
  'Shooter & Survival'
];

export const MAC_GAMES_CATALOGUE: MacGameItem[] = [
  {
    id: 'mac-hitman-goty',
    title: 'HITMAN – Game of the Year Edition',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/236870/header.jpg'
  },
  {
    id: 'mac-mortal-kombat-x',
    title: 'Mortal Kombat X',
    category: 'Fighting & Sports',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/307780/header.jpg'
  },
  {
    id: 'mac-battlefield-1',
    title: 'Battlefield 1',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1238840/header.jpg'
  },
  {
    id: 'mac-tekken-7',
    title: 'Tekken 7',
    category: 'Fighting & Sports',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/389730/header.jpg'
  },
  {
    id: 'mac-uncharted-legacy',
    title: 'UNCHARTED: Legacy of Thieves Collection',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg'
  },
  {
    id: 'mac-elden-ring',
    title: 'Elden Ring',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg'
  },
  {
    id: 'mac-dark-souls-3',
    title: 'Dark Souls III',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg'
  },
  {
    id: 'mac-007-first-light',
    title: '007 First Light',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage:
      'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3768760/be65391533f072e79699be70ef2d47b7b2ac57ee/header_alt_assets_5.jpg?t=1793979129'
  },
  {
    id: 'mac-subnautica',
    title: 'Subnautica',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/264710/header.jpg'
  },
  {
    id: 'mac-inside',
    title: 'INSIDE',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/304430/header.jpg'
  },
  {
    id: 'mac-red-dead-redemption',
    title: 'Red Dead Redemption',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2668510/header.jpg'
  },
  {
    id: 'mac-far-cry-5',
    title: 'Far Cry 5',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/552520/header.jpg'
  },
  {
    id: 'mac-resident-evil-village',
    title: 'Resident Evil Village',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg'
  },
  {
    id: 'mac-gta-vice-city-enhanced',
    title: 'GTA Vice City Enhanced',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1546990/header.jpg'
  },
  {
    id: 'mac-watch-dogs-2',
    title: 'Watch Dogs 2',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/447040/header.jpg'
  },
  {
    id: 'mac-cyberpunk-2077-ultimate',
    title: 'Cyberpunk 2077: Ultimate Edition',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg'
  },
  {
    id: 'mac-it-takes-two',
    title: 'It Takes Two',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1426210/header.jpg'
  },
  {
    id: 'mac-gta-san-andreas-definitive',
    title: 'GTA San Andreas – Definitive Edition',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1547000/header.jpg'
  },
  {
    id: 'mac-fifa-22',
    title: 'FIFA 22',
    category: 'Fighting & Sports',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1506830/header.jpg'
  },
  {
    id: 'mac-ghost-of-tsushima',
    title: 'Ghost of Tsushima',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg'
  },
  {
    id: 'mac-wwe-2k20',
    title: 'WWE 2K20',
    category: 'Fighting & Sports',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1015500/header.jpg'
  },
  {
    id: 'mac-last-of-us-part-1',
    title: 'The Last of Us: Part I',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg'
  },
  {
    id: 'mac-last-of-us-part-2-remastered',
    title: 'The Last of Us Part II Remastered',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg'
  },
  {
    id: 'mac-cod-black-ops-3',
    title: 'Call of Duty: Black Ops III',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/311210/header.jpg'
  },
  {
    id: 'mac-god-of-war-ragnarok',
    title: 'God of War Ragnarök',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg'
  },
  {
    id: 'mac-nfs-most-wanted-black',
    title: 'Need for Speed: Most Wanted Black Edition',
    category: 'Fighting & Sports',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1262560/header.jpg'
  },
  {
    id: 'mac-black-myth-wukong',
    title: 'Black Myth: Wukong',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg'
  },
  {
    id: 'mac-rise-of-the-tomb-raider',
    title: 'Rise of the Tomb Raider',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/391220/header.jpg'
  },
  {
    id: 'mac-resident-evil-4',
    title: 'Resident Evil 4',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg'
  },
  {
    id: 'mac-god-of-war-2',
    title: 'God of War II',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage:
      'https://image.api.playstation.com/vulcan/img/rnd/202011/0711/p8JCvA8692BICXAPoyylh7ed.png'
  },
  {
    id: 'mac-spider-man-remastered',
    title: 'Marvel’s Spider-Man Remastered',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg'
  },
  {
    id: 'mac-gta-4',
    title: 'GTA IV',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/12210/header.jpg'
  },
  {
    id: 'mac-cod-4-modern-warfare',
    title: 'Call of Duty 4: Modern Warfare',
    category: 'Shooter & Survival',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/7940/header.jpg'
  },
  {
    id: 'mac-spider-man-miles-morales',
    title: 'Marvel’s Spider-Man: Miles Morales',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817190/header.jpg'
  },
  {
    id: 'mac-gta-v-enhanced',
    title: 'GTA V Enhanced',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg'
  },
  {
    id: 'mac-bayonetta',
    title: 'Bayonetta',
    category: 'Action & Story',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/460790/header.jpg'
  },
  {
    id: 'mac-red-dead-redemption-2',
    title: 'Red Dead Redemption 2',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg'
  },
  {
    id: 'mac-gta-v-mega-ramp-9-maps',
    title: 'GTA V Mega Ramp – 9 Maps',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg'
  },
  {
    id: 'mac-gta-v-direct-play',
    title: 'GTA V – Direct Play, No Emulator',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · Zero Setup',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg'
  },
  {
    id: 'mac-gta-5-mega-ramp-spiderman',
    title: 'GTA 5 Mega Ramp Spider-Man World Map + 36 Characters',
    category: 'Open World & GTA',
    badgeText: 'Direct Run · No Emulator',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg'
  }
];
