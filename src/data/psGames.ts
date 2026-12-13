export type PsLetterGroup =
  | '# - A'
  | 'B'
  | 'C'
  | 'D'
  | 'E - F'
  | 'G'
  | 'H - J'
  | 'L - M'
  | 'N - P'
  | 'R'
  | 'S'
  | 'T'
  | 'U - Z';

export type PsPlatform = 'PS4 & PS5' | 'PS5' | 'PS4';

export interface PsGameItem {
  id: string;
  title: string;
  group: PsLetterGroup;
  platform: PsPlatform;
  coverImage: string;
}

export const PS_LETTER_GROUPS: PsLetterGroup[] = [
  '# - A',
  'B',
  'C',
  'D',
  'E - F',
  'G',
  'H - J',
  'L - M',
  'N - P',
  'R',
  'S',
  'T',
  'U - Z'
];

export const PS_GAMES_CATALOGUE: PsGameItem[] = [
  // 【 # – A 】
  {
    id: 'ps-007-first-light',
    title: '007 FIRST LIGHT',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3768760/be65391533f072e79699be70ef2d47b7b2ac57ee/header_alt_assets_5.jpg?t=1793979129'
  },
  {
    id: 'ps-a-plague-tale-innocence',
    title: 'A PLAGUE TALE: INNOCENCE',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/752590/header.jpg'
  },
  {
    id: 'ps-a-plague-tale-requiem',
    title: 'A PLAGUE TALE: REQUIEM',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1182900/header.jpg'
  },
  {
    id: 'ps-a-plague-tale-resonance',
    title: 'A PLAGUE TALE: RESONANCE',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2713000/fd497979801c646561040243e1aa64a73d11f13a/header.jpg?t=1790254824'
  },
  {
    id: 'ps-a-way-out',
    title: 'A WAY OUT',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1222700/header.jpg'
  },
  {
    id: 'ps-ac-black-flag-resynced',
    title: 'AC BLACK FLAG RESYNCED',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3751950/8a128a3d00e5c23fd36443876a60e1b6d497fc7b/header_alt_assets_0.jpg'
  },
  {
    id: 'ps-ac-mirage',
    title: 'AC MIRAGE',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3035570/header.jpg'
  },
  {
    id: 'ps-ac-odyssey',
    title: 'AC ODYSSEY',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/812140/header.jpg'
  },
  {
    id: 'ps-ac-origins',
    title: 'AC ORIGINS',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/582160/header.jpg'
  },
  {
    id: 'ps-ac-shadows',
    title: 'AC SHADOWS',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3159330/header.jpg'
  },
  {
    id: 'ps-ac-unity',
    title: 'AC UNITY',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/289650/header.jpg'
  },
  {
    id: 'ps-ac-valhalla',
    title: 'AC VALHALLA',
    group: '# - A',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2208920/header.jpg'
  },
  {
    id: 'ps-alan-wake-2',
    title: 'ALAN WAKE 2',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202305/2420/c3daf3037feb797d9e71b81618e3b5ff3ff1f9609db5a4a2.png'
  },
  {
    id: 'ps-arc-raiders',
    title: 'ARC RAIDERS',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1808500/header.jpg'
  },
  {
    id: 'ps-astro-bot',
    title: 'ASTRO BOT',
    group: '# - A',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202406/0500/8f15268257b878597757fcc5f2c9545840867bc71fc863b1.png'
  },

  // 【 B 】
  {
    id: 'ps-batman-collection',
    title: 'BATMAN COLLECTION',
    group: 'B',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/208650/header.jpg'
  },
  {
    id: 'ps-battlefield-v',
    title: 'BATTLEFIELD V',
    group: 'B',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1238810/header.jpg'
  },
  {
    id: 'ps-battlefield-vi',
    title: 'BATTLEFIELD VI',
    group: 'B',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2807960/header.jpg'
  },
  {
    id: 'ps-beast-of-reincarnation',
    title: 'BEAST OF REINCARNATION',
    group: 'B',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2001760/d068139fe039e26a6a9d9f57ac5d89785b984d33/header.jpg?t=1796856889'
  },
  {
    id: 'ps-black-myth-wukong',
    title: 'BLACK MYTH WUKONG',
    group: 'B',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg'
  },
  {
    id: 'ps-bloodborne',
    title: 'BLOODBORNE',
    group: 'B',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/img/rnd/202011/0713/WSZqsrnejjt85wYmUqeBQvMQ.png'
  },
  {
    id: 'ps-blood-of-dawnwalker',
    title: 'BLOOD OF DAWNWALKER',
    group: 'B',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3751260/a7062f3b59d491c2678e3fd7ce2672858e480641/header.jpg?t=1797002542'
  },
  {
    id: 'ps-bully',
    title: 'BULLY',
    group: 'B',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/12200/header.jpg'
  },

  // 【 C 】
  {
    id: 'ps-cod-black-ops-3',
    title: 'COD BLACK OPS 3',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/311210/header.jpg'
  },
  {
    id: 'ps-cod-black-ops-6',
    title: 'COD BLACK OPS 6',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4384550/836828b783fc1208664d6c3f9fe88e9abf060813/header.jpg?t=1783699904'
  },
  {
    id: 'ps-cod-black-ops-7',
    title: 'COD BLACK OPS 7',
    group: 'C',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3606480/d7041a15f572f7702d5f4bc97e498cd3e1cc62e2/header.jpg?t=1789747703'
  },
  {
    id: 'ps-cod-cold-war',
    title: 'COD COLD WAR',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1985810/header.jpg'
  },
  {
    id: 'ps-cod-ghosts',
    title: 'COD GHOSTS',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/209160/header.jpg'
  },
  {
    id: 'ps-cod-mw-1',
    title: 'COD MW 1',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4435490/0c492be3204835d71e8b454b6eb1817f8ff68c0d/header.jpg?t=1794873974'
  },
  {
    id: 'ps-cod-mw-2',
    title: 'COD MW 2',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595230/ce4d5e53b36cb9d3c4309d1df72bf8663bbbc7ef/header.jpg?t=1778886532'
  },
  {
    id: 'ps-cod-mw-3',
    title: 'COD MW 3',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3595270/7d0f21912a075c33bbb5ea558100e187ceb234ac/header.jpg?t=1778886604'
  },
  {
    id: 'ps-cod-vanguard',
    title: 'COD VANGUARD',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1985820/header.jpg'
  },
  {
    id: 'ps-cod-world-war',
    title: 'COD WORLD WAR',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/476600/header.jpg'
  },
  {
    id: 'ps-control-resonant',
    title: 'CONTROL RESONANT',
    group: 'C',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3669870/dea88cff595dbbf2bf6eb2a306dca9b80c6871ee/header_alt_assets_0.jpg?t=1796909401'
  },
  {
    id: 'ps-crew-motorfest',
    title: 'CREW MOTORFEST',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2698940/header.jpg'
  },
  {
    id: 'ps-cricket-24',
    title: 'CRICKET 24',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358260/header.jpg'
  },
  {
    id: 'ps-cricket-26',
    title: 'CRICKET 26',
    group: 'C',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3468650/8dab14faa58adcc155553cfd67d0a552460d9b25/header.jpg?t=1783998755'
  },
  {
    id: 'ps-crimson-desert',
    title: 'CRIMSON DESERT',
    group: 'C',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3321460/header.jpg'
  },
  {
    id: 'ps-cyberpunk',
    title: 'CYBERPUNK',
    group: 'C',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg'
  },
  {
    id: 'ps-cyberpunk-phantom-liberty',
    title: 'CYBERPUNK PHANTOM LIBERTY',
    group: 'C',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2138330/header.jpg'
  },

  // 【 D 】
  {
    id: 'ps-days-gone',
    title: 'DAYS GONE',
    group: 'D',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1259420/header.jpg'
  },
  {
    id: 'ps-dead-island-2',
    title: 'DEAD ISLAND 2',
    group: 'D',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/934700/header.jpg'
  },
  {
    id: 'ps-dead-space',
    title: 'DEAD SPACE',
    group: 'D',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1693980/header.jpg'
  },
  {
    id: 'ps-death-stranding-2',
    title: 'DEATH STRANDING 2',
    group: 'D',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3280350/6270c77b0729e2df0a17d660286eeddfd9169386/header.jpg?t=1774022345'
  },
  {
    id: 'ps-detroit-become-human',
    title: 'DETROIT BECOME HUMAN',
    group: 'D',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1222140/header.jpg'
  },
  {
    id: 'ps-devil-may-cry-5-adv-ps5',
    title: 'DEVIL MAY CRY 5 (ADV PS5)',
    group: 'D',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/601150/header.jpg'
  },
  {
    id: 'ps-doom-eternal',
    title: 'DOOM ETERNAL',
    group: 'D',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg'
  },
  {
    id: 'ps-dragon-ball-xenoverse-deluxe',
    title: 'DRAGON BALL XENOVERSE DELUXE',
    group: 'D',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/454650/header.jpg'
  },
  {
    id: 'ps-dying-light-beast-2',
    title: 'DYING LIGHT BEAST 2',
    group: 'D',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3008130/header.jpg'
  },
  {
    id: 'ps-dying-light-definitive',
    title: 'DYING LIGHT (DEFINITIVE EDITION)',
    group: 'D',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/239140/header.jpg'
  },

  // 【 E – F 】
  {
    id: 'ps-elden-ring',
    title: 'ELDEN RING',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg'
  },
  {
    id: 'ps-expedition-33',
    title: 'EXPEDITION 33',
    group: 'E - F',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1903340/header.jpg'
  },
  {
    id: 'ps-f1-25',
    title: 'F1 25',
    group: 'E - F',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3059520/76dc8ac45f1bd6dec26e04434ca1c8814e7bb330/header.jpg?t=1786646076'
  },
  {
    id: 'ps-fallout-4',
    title: 'FALLOUT 4',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/377160/header.jpg'
  },
  {
    id: 'ps-far-cry-4',
    title: 'FAR CRY 4',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/298110/header.jpg'
  },
  {
    id: 'ps-far-cry-5',
    title: 'FAR CRY 5',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/552520/header.jpg'
  },
  {
    id: 'ps-far-cry-6',
    title: 'FAR CRY 6',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2369390/header.jpg'
  },
  {
    id: 'ps-fc-25',
    title: 'FC 25',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2669320/header.jpg'
  },
  {
    id: 'ps-fc-26',
    title: 'FC 26',
    group: 'E - F',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3405690/2d96aa1b06e453cd62dae9029d412f19e61932c3/header.jpg?t=1789751159'
  },
  {
    id: 'ps-fc-26-ultimate',
    title: 'FC 26 ULTIMATE EDITION',
    group: 'E - F',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3405690/2d96aa1b06e453cd62dae9029d412f19e61932c3/header.jpg?t=1789751159'
  },
  {
    id: 'ps-fc-27',
    title: 'FC 27',
    group: 'E - F',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2669320/header.jpg'
  },
  {
    id: 'ps-flight-simulator-24',
    title: 'FLIGHT SIMULATOR 24',
    group: 'E - F',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2537590/header.jpg'
  },
  {
    id: 'ps-forza-horizon-5',
    title: 'FORZA HORIZON 5',
    group: 'E - F',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg'
  },

  // 【 G 】
  {
    id: 'ps-gears-of-war-reloaded',
    title: 'GEARS OF WAR RELOADED',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2523720/2ba5d8203b18c38fb2d10b14e92a285a850f08ab/header.jpg?t=1757024702'
  },
  {
    id: 'ps-ghost-of-tsushima-ps4',
    title: 'GHOST OF TSUSHIMA (PS4)',
    group: 'G',
    platform: 'PS4',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202106/2322/c16gs6a7lbAYzPf7ZTikbH1c.png'
  },
  {
    id: 'ps-ghost-of-tsushima-ps5',
    title: 'GHOST OF TSUSHIMA (PS5)',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg'
  },
  {
    id: 'ps-ghost-of-yotei',
    title: 'GHOST OF YOTEI',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202607/2723/890df32c227f619c5bd80e9f34ba2be53d0fea4b1615adee.png'
  },
  {
    id: 'ps-ghost-recon-breakpoint',
    title: 'GHOST RECON BREAKPOINT',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2231380/header.jpg'
  },
  {
    id: 'ps-ghost-recon-wildlands',
    title: 'GHOST RECON WILDLANDS',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/460930/header.jpg'
  },
  {
    id: 'ps-ghostrunner-2',
    title: 'GHOSTRUNNER 2',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2144740/header.jpg'
  },
  {
    id: 'ps-god-of-war-2018',
    title: 'GOD OF WAR 2018',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg'
  },
  {
    id: 'ps-god-of-war-2018-gold',
    title: 'GOD OF WAR 2018 GOLD',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/img/rnd/202011/1021/X3WIAh63yKhRRiMohLoJMeQu.png'
  },
  {
    id: 'ps-god-of-war-3',
    title: 'GOD OF WAR 3',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/img/rnd/202011/0711/p8JCvA8692BICXAPoyylh7ed.png'
  },
  {
    id: 'ps-god-of-war-ragnarok-ps4',
    title: 'GOD OF WAR RAGNAROK (PS4)',
    group: 'G',
    platform: 'PS4',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202503/2016/b69c06fb108299866057126b0d3a0530bdf96a39d2ce1cb9.png'
  },
  {
    id: 'ps-god-of-war-ragnarok-ps5',
    title: 'GOD OF WAR RAGNAROK (PS5)',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg'
  },
  {
    id: 'ps-god-of-war-sparta-ps5',
    title: 'GOD OF WAR SPARTA (PS5)',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202602/0519/7260437aae9056d5bd34225e4fce98ca8bb0ef1cd8e6471f.png'
  },
  {
    id: 'ps-gran-turismo-7',
    title: 'GRAN TURISMO 7',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202511/0707/4c622dfa581566c2647bc907e5119cd375ce3a11c03e916e.png'
  },
  {
    id: 'ps-gta-trilogy',
    title: 'GTA TRILOGY',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1546970/header.jpg?t=1781138540'
  },
  {
    id: 'ps-gta-v',
    title: 'GTA V',
    group: 'G',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg'
  },
  {
    id: 'ps-gta-vi-standard',
    title: 'GTA VI STANDARD',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202606/1819/f73cd287d6bbf6a95aa5a93f5a294a2614288a00af4dcdba.png'
  },
  {
    id: 'ps-gta-vi-ultimate',
    title: 'GTA VI ULTIMATE',
    group: 'G',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202606/1819/f73cd287d6bbf6a95aa5a93f5a294a2614288a00af4dcdba.png'
  },

  // 【 H – J 】
  {
    id: 'ps-halo',
    title: 'HALO',
    group: 'H - J',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1240440/header.jpg'
  },
  {
    id: 'ps-hitman-woa-ps5',
    title: 'HITMAN WOA (PS5)',
    group: 'H - J',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1659040/header.jpg'
  },
  {
    id: 'ps-hogwarts-legacy',
    title: 'HOGWARTS LEGACY',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg'
  },
  {
    id: 'ps-horizon-forbidden-west',
    title: 'HORIZON FORBIDDEN WEST',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg'
  },
  {
    id: 'ps-horizon-forbidden-west-complete',
    title: 'HORIZON FORBIDDEN WEST (COMPLETE)',
    group: 'H - J',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg'
  },
  {
    id: 'ps-horizon-zero-dawn',
    title: 'HORIZON ZERO DAWN',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2561580/header.jpg'
  },
  {
    id: 'ps-infamous-second-son',
    title: 'INFAMOUS SECOND SON',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/img/rnd/202011/0700/enLAr4eVGBxWjrHh5nLTUSnn.png'
  },
  {
    id: 'ps-it-takes-two',
    title: 'IT TAKES TWO',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1426210/header.jpg'
  },
  {
    id: 'ps-injustice-2',
    title: 'INJUSTICE 2',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/627270/header.jpg'
  },
  {
    id: 'ps-just-cause-4',
    title: 'JUST CAUSE 4',
    group: 'H - J',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/517630/header.jpg'
  },

  // 【 L – M 】
  {
    id: 'ps-last-of-us-1-ps4',
    title: 'LAST OF US 1 (PS4)',
    group: 'L - M',
    platform: 'PS4',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202206/0720/eEczyEMDd2BLa3dtkGJVE9Id.png'
  },
  {
    id: 'ps-last-of-us-1-ps5',
    title: 'LAST OF US 1 (PS5)',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg'
  },
  {
    id: 'ps-last-of-us-2',
    title: 'LAST OF US 2',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202312/0117/315718bce7eed62e3cf3fb02d61b81ff1782d6b6cf850fa4.png'
  },
  {
    id: 'ps-last-of-us-2-remastered',
    title: 'LAST OF US 2 REMASTERED',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg'
  },
  {
    id: 'ps-little-nightmares-2',
    title: 'LITTLE NIGHTMARES 2',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/860510/header.jpg'
  },
  {
    id: 'ps-little-nightmares-3',
    title: 'LITTLE NIGHTMARES 3',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1392860/header.jpg'
  },
  {
    id: 'ps-life-is-strange',
    title: 'LIFE IS STRANGE',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/cdn/EP0082/CUSA01435_00/knftdqj5E5MlqC3CmwvKz2PBSVmml9Rb.png'
  },
  {
    id: 'ps-mafia-trilogy',
    title: 'MAFIA TRILOGY',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202009/0902/7CAOfTFXzgypO4TWHnWtQstC.png'
  },
  {
    id: 'ps-mafia-the-old-country',
    title: 'MAFIA: THE OLD COUNTRY',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1941540/header.jpg'
  },
  {
    id: 'ps-metal-gear-solid-snake-eater',
    title: 'METAL GEAR SOLID: SNAKE EATER',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2417610/header.jpg'
  },
  {
    id: 'ps-metal-gear-solid-volume-2',
    title: 'METAL GEAR SOLID: VOLUME 2',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3859630/31d5f5ef4a143bf915429e307f37cab6e2939678/header.jpg?t=1787837610'
  },
  {
    id: 'ps-metro-saga-bundle',
    title: 'METRO SAGA BUNDLE',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/412020/header.jpg'
  },
  {
    id: 'ps-minecraft',
    title: 'MINECRAFT',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202407/0401/670c294ded3baf4fa11068db2ec6758c63f7daeb266a35a1.png'
  },
  {
    id: 'ps-mk-1',
    title: 'MK 1',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1971870/header.jpg'
  },
  {
    id: 'ps-mk-1-definitive',
    title: 'MK 1 DEFINITIVE',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1971870/header.jpg'
  },
  {
    id: 'ps-mk-11',
    title: 'MK 11',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/976310/header.jpg'
  },
  {
    id: 'ps-mk-11-ultimate',
    title: 'MK 11 ULTIMATE',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/976310/header.jpg'
  },
  {
    id: 'ps-mortal-shell-2',
    title: 'MORTAL SHELL 2',
    group: 'L - M',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2584270/0a4c23b70ced29fac344186ea564dae67c80cfd6/header.jpg?t=1795971855'
  },
  {
    id: 'ps-moto-gp-23',
    title: 'MOTO GP 23',
    group: 'L - M',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2100160/header.jpg'
  },

  // 【 N – P 】
  {
    id: 'ps-nba-2k26',
    title: 'NBA 2K26',
    group: 'N - P',
    platform: 'PS4 & PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3472040/f7e126add75c3b09779b44cd349be93d31b0a80b/header.jpg?t=1796237519'
  },
  {
    id: 'ps-nfs-heat',
    title: 'NFS HEAT',
    group: 'N - P',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1222680/header.jpg'
  },
  {
    id: 'ps-nfs-hot-pursuit',
    title: 'NFS HOT PURSUIT',
    group: 'N - P',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1328660/header.jpg'
  },
  {
    id: 'ps-nfs-payback',
    title: 'NFS PAYBACK',
    group: 'N - P',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1262580/header.jpg'
  },
  {
    id: 'ps-nfs-unbound',
    title: 'NFS UNBOUND',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1846380/header.jpg'
  },
  {
    id: 'ps-nfs-unbound-ultimate',
    title: 'NFS UNBOUND ULTIMATE',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1846380/header.jpg'
  },
  {
    id: 'ps-ninja-gaiden-4',
    title: 'NINJA GAIDEN 4',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2627260/header.jpg'
  },
  {
    id: 'ps-nioh-3',
    title: 'NIOH 3',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3681010/a21264e9fd476dcb2901c2432b598107d024c5a8/header.jpg?t=1796892629'
  },
  {
    id: 'ps-onimusha-way-of-the-sword',
    title: 'ONIMUSHA: WAY OF THE SWORD',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2638890/header.jpg'
  },
  {
    id: 'ps-palworld',
    title: 'PALWORLD',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1623730/header.jpg'
  },
  {
    id: 'ps-phantom-blade-zero',
    title: 'PHANTOM BLADE ZERO',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/4115450/aef06490c9a4ad912142fe3b766ee08a2b38ef80/capsule_231x87.jpg?t=1793261976'
  },
  {
    id: 'ps-phasmophobia',
    title: 'PHASMOPHOBIA',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/739630/header.jpg'
  },
  {
    id: 'ps-pragmata',
    title: 'PRAGMATA',
    group: 'N - P',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3357650/e32e168b25ed68a0cf6264c220c07e96c2abfb56/header.jpg?t=1791454600'
  },

  // 【 R 】
  {
    id: 'ps-rdr2-ultimate',
    title: 'RDR2 ULTIMATE',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg'
  },
  {
    id: 'ps-reanimal',
    title: 'REANIMAL',
    group: 'R',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2129530/header.jpg'
  },
  {
    id: 'ps-resident-evil-2',
    title: 'RESIDENT EVIL 2',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/883710/header.jpg'
  },
  {
    id: 'ps-resident-evil-2-3',
    title: 'RESIDENT EVIL 2 + 3',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/883710/header.jpg'
  },
  {
    id: 'ps-resident-evil-3',
    title: 'RESIDENT EVIL 3',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/952060/header.jpg'
  },
  {
    id: 'ps-resident-evil-4-remake',
    title: 'RESIDENT EVIL 4 REMAKE',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg'
  },
  {
    id: 'ps-resident-evil-4-remake-gold',
    title: 'RESIDENT EVIL 4 REMAKE GOLD',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg'
  },
  {
    id: 'ps-resident-evil-5',
    title: 'RESIDENT EVIL 5',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/21690/header.jpg'
  },
  {
    id: 'ps-resident-evil-6',
    title: 'RESIDENT EVIL 6',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/221040/header.jpg'
  },
  {
    id: 'ps-resident-evil-7-gold',
    title: 'RESIDENT EVIL 7 GOLD',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/418370/header.jpg'
  },
  {
    id: 'ps-resident-evil-9-requiem',
    title: 'RESIDENT EVIL 9 REQUIEM',
    group: 'R',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3764200/ce5437442768e38eb575f205ab9397d0264017b0/header.jpg?t=1779840172'
  },
  {
    id: 'ps-resident-evil-biohazard',
    title: 'RESIDENT EVIL BIOHAZARD',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202206/0207/V6IViuKogBMRtajqjnYrcj0e.png'
  },
  {
    id: 'ps-resident-evil-village-gold',
    title: 'RESIDENT EVIL VILLAGE (GOLD)',
    group: 'R',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1196590/header.jpg'
  },
  {
    id: 'ps-ride-5',
    title: 'RIDE 5',
    group: 'R',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1650010/header.jpg'
  },

  // 【 S 】
  {
    id: 'ps-saros',
    title: 'SAROS',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202509/2318/78549217df5077bea107700e077d04be6a9a4b0dfbcd821a.png'
  },
  {
    id: 'ps-sekiro',
    title: 'SEKIRO',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg'
  },
  {
    id: 'ps-shadow-of-tomb-raider',
    title: 'SHADOW OF TOMB RAIDER',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/750920/header.jpg'
  },
  {
    id: 'ps-sifu',
    title: 'SIFU',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2138710/header.jpg'
  },
  {
    id: 'ps-silent-hill-2',
    title: 'SILENT HILL 2',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2124490/header.jpg'
  },
  {
    id: 'ps-silent-hill-f',
    title: 'SILENT HILL F',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2947440/header.jpg'
  },
  {
    id: 'ps-silent-hill-townfall',
    title: 'SILENT HILL: TOWNFALL',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1636440/0ed1cb4bc30631f95b92f7f13bb06c15d49b4afa/header.jpg?t=1796793328'
  },
  {
    id: 'ps-sniper-elite-4',
    title: 'SNIPER ELITE 4',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/312660/header.jpg'
  },
  {
    id: 'ps-sniper-elite-5',
    title: 'SNIPER ELITE 5',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1029690/header.jpg'
  },
  {
    id: 'ps-sniper-ghost-warriors-contracts-2',
    title: 'SNIPER GHOST WARRIORS CONTRACTS 2',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1338770/header.jpg'
  },
  {
    id: 'ps-sniper-ghost-warriors-contracts-3-unlimited',
    title: 'SNIPER GHOST WARRIORS (CONTRACTS + 3 UNLIMITED EDITION)',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1338770/header.jpg'
  },
  {
    id: 'ps-snowrunner',
    title: 'SNOWRUNNER',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1465360/header.jpg'
  },
  {
    id: 'ps-snowrunner-1-yr-anniv',
    title: 'SNOWRUNNER 1 YR ANNIV.',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1465360/header.jpg'
  },
  {
    id: 'ps-spiderman-1',
    title: 'SPIDERMAN 1',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg'
  },
  {
    id: 'ps-spiderman-1-all-dlc',
    title: 'SPIDERMAN 1 ALL DLC',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg'
  },
  {
    id: 'ps-spiderman-2',
    title: 'SPIDERMAN 2',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg'
  },
  {
    id: 'ps-spiderman-miles',
    title: 'SPIDERMAN MILES',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1817190/header.jpg'
  },
  {
    id: 'ps-split-fiction',
    title: 'SPLIT FICTION',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2001120/header.jpg'
  },
  {
    id: 'ps-star-wars-jedi',
    title: 'STAR WARS: JEDI',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1774580/header.jpg'
  },
  {
    id: 'ps-star-wars-outlaws',
    title: 'STAR WARS: OUTLAWS',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2842040/header.jpg'
  },
  {
    id: 'ps-street-fighter-6',
    title: 'STREET FIGHTER 6',
    group: 'S',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1364780/header.jpg'
  },
  {
    id: 'ps-suicide-squad',
    title: 'SUICIDE SQUAD',
    group: 'S',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/315210/header.jpg'
  },

  // 【 T 】
  {
    id: 'ps-tekken-7',
    title: 'TEKKEN 7',
    group: 'T',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/389730/header.jpg'
  },
  {
    id: 'ps-tekken-7-definitive',
    title: 'TEKKEN 7 DEFINITIVE',
    group: 'T',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/389730/header.jpg'
  },
  {
    id: 'ps-tekken-8',
    title: 'TEKKEN 8',
    group: 'T',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg'
  },
  {
    id: 'ps-tekken-8-advance-edition',
    title: 'TEKKEN 8 ADVANCE EDITION',
    group: 'T',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg'
  },
  {
    id: 'ps-the-evil-within',
    title: 'THE EVIL WITHIN',
    group: 'T',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/268050/header.jpg'
  },
  {
    id: 'ps-the-sinking-city-2',
    title: 'THE SINKING CITY 2',
    group: 'T',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2825860/header.jpg'
  },
  {
    id: 'ps-the-blood-of-dawnwalker',
    title: 'THE BLOOD OF DAWNWALKER',
    group: 'T',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3751260/a7062f3b59d491c2678e3fd7ce2672858e480641/header.jpg?t=1797002542'
  },
  {
    id: 'ps-titanfall-2',
    title: 'TITANFALL 2',
    group: 'T',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1237970/header.jpg'
  },
  {
    id: 'ps-tomb-raider-trilogy',
    title: 'TOMB RAIDER TRILOGY',
    group: 'T',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/391220/header.jpg'
  },

  // 【 U – Z 】
  {
    id: 'ps-ufc-5',
    title: 'UFC 5',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202309/0421/418704276d35ce02e8cb532c6ca3826cf866ad2ec66c0b17.png'
  },
  {
    id: 'ps-ufc-6',
    title: 'UFC 6',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202309/0421/418704276d35ce02e8cb532c6ca3826cf866ad2ec66c0b17.png'
  },
  {
    id: 'ps-unravel-2',
    title: 'UNRAVEL 2',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1225570/header.jpg'
  },
  {
    id: 'ps-uncharted-4-ps4',
    title: 'UNCHARTED 4 (PS4)',
    group: 'U - Z',
    platform: 'PS4',
    coverImage: 'https://image.api.playstation.com/vulcan/img/rnd/202011/1018/SGqMZHd7WWmN4XIcLfYMxJsc.png'
  },
  {
    id: 'ps-uncharted-4-ps5',
    title: 'UNCHARTED 4 (PS5)',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg'
  },
  {
    id: 'ps-uncharted-nathan',
    title: 'UNCHARTED NATHAN',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/img/rnd/202011/1101/zC3kulm2Ho3ZE38ZUYHW7WMK.png'
  },
  {
    id: 'ps-until-dawn',
    title: 'UNTIL DAWN',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2172010/header.jpg'
  },
  {
    id: 'ps-watch-dogs-2',
    title: 'WATCH DOGS 2',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/447040/header.jpg'
  },
  {
    id: 'ps-watch-dogs-legion',
    title: 'WATCH DOGS: LEGION',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2239550/header.jpg'
  },
  {
    id: 'ps-witcher-3',
    title: 'WITCHER 3',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg'
  },
  {
    id: 'ps-witcher-3-remastered',
    title: 'WITCHER 3 REMASTERED',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg'
  },
  {
    id: 'ps-wolverine',
    title: 'WOLVERINE',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://image.api.playstation.com/vulcan/ap/rnd/202605/2215/a69481c5fa50fe19f42896d84fb7cbf37ab8646801a93322.png'
  },
  {
    id: 'ps-wuchang',
    title: 'WUCHANG',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2277560/header.jpg'
  },
  {
    id: 'ps-wwe-25',
    title: 'WWE 25',
    group: 'U - Z',
    platform: 'PS4 & PS5',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2878960/header.jpg'
  },
  {
    id: 'ps-wwe-26',
    title: 'WWE 26',
    group: 'U - Z',
    platform: 'PS5',
    coverImage: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3717070/6e590c37107f7306ab9e42cc07d2aa92327625d1/header.jpg?t=1793220236'
  }
];
