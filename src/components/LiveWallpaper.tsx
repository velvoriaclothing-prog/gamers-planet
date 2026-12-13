import React from 'react';

const BACKGROUND_GAME_CARDS = [
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg', // Red Dead Redemption 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',  // Grand Theft Auto V
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg', // Ghost of Tsushima
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg', // Black Myth: Wukong
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg', // Cyberpunk 2077
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg', // God of War Ragnarok
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg', // ELDEN RING
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg', // Marvel's Spider-Man 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg', // Forza Horizon 5
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg', // UNCHARTED Legacy of Thieves
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg', // Red Dead Redemption 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/header.jpg', // Lies of P
  'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg',  // The Witcher 3
  'https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg',  // Sekiro
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg', // Resident Evil 4
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg', // Horizon Forbidden West
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1778820/header.jpg', // TEKKEN 8
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg', // God of War
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg', // Spider-Man Remastered
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1259420/header.jpg', // Days Gone
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg', // Red Dead Redemption 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1182900/header.jpg', // A Plague Tale Requiem
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1850570/header.jpg', // Death Stranding
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1222140/header.jpg', // Detroit Become Human
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2124490/header.jpg', // Silent Hill 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/374320/header.jpg',  // Dark Souls III
  'https://cdn.cloudflare.steamstatic.com/steam/apps/601150/header.jpg',  // Devil May Cry 5
  'https://cdn.cloudflare.steamstatic.com/steam/apps/391220/header.jpg',  // Rise of the Tomb Raider
  'https://cdn.cloudflare.steamstatic.com/steam/apps/870780/header.jpg',  // Control Ultimate Edition
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1774580/header.jpg', // Star Wars Jedi Survivor
];

const SNOWFLAKES = [
  { left: '2%', size: 3.5, duration: '15s', delay: '-2s', drift: '22px', opacity: 0.55 },
  { left: '6%', size: 2.5, duration: '21s', delay: '-9s', drift: '-16px', opacity: 0.35 },
  { left: '10%', size: 4, duration: '13s', delay: '-5s', drift: '26px', opacity: 0.6 },
  { left: '14%', size: 2.5, duration: '19s', delay: '-14s', drift: '-20px', opacity: 0.4 },
  { left: '18%', size: 3, duration: '17s', delay: '-7s', drift: '18px', opacity: 0.5 },
  { left: '23%', size: 4.5, duration: '14s', delay: '-11s', drift: '-24px', opacity: 0.65 },
  { left: '27%', size: 2.5, duration: '22s', delay: '-3s', drift: '14px', opacity: 0.38 },
  { left: '32%', size: 3.5, duration: '16s', delay: '-15s', drift: '-18px', opacity: 0.52 },
  { left: '36%', size: 3, duration: '18s', delay: '-6s', drift: '20px', opacity: 0.48 },
  { left: '41%', size: 4, duration: '13.5s', delay: '-12s', drift: '-15px', opacity: 0.58 },
  { left: '45%', size: 2.5, duration: '20s', delay: '-4s', drift: '18px', opacity: 0.36 },
  { left: '50%', size: 3.5, duration: '15.5s', delay: '-10s', drift: '-22px', opacity: 0.54 },
  { left: '54%', size: 4.5, duration: '14.5s', delay: '-1s', drift: '24px', opacity: 0.62 },
  { left: '59%', size: 2.5, duration: '19.5s', delay: '-8s', drift: '-16px', opacity: 0.4 },
  { left: '63%', size: 3, duration: '16.5s', delay: '-13s', drift: '19px', opacity: 0.5 },
  { left: '68%', size: 4, duration: '14s', delay: '-4.5s', drift: '-20px', opacity: 0.6 },
  { left: '72%', size: 2.5, duration: '21s', delay: '-16s', drift: '15px', opacity: 0.35 },
  { left: '77%', size: 3.5, duration: '15s', delay: '-6.5s', drift: '-18px', opacity: 0.55 },
  { left: '81%', size: 4, duration: '13s', delay: '-2.5s', drift: '22px', opacity: 0.6 },
  { left: '86%', size: 3, duration: '18s', delay: '-11.5s', drift: '-14px', opacity: 0.45 },
  { left: '90%', size: 4.5, duration: '14.5s', delay: '-7.5s', drift: '20px', opacity: 0.62 },
  { left: '94%', size: 2.5, duration: '20s', delay: '-14.5s', drift: '-18px', opacity: 0.38 },
  { left: '98%', size: 3.5, duration: '16s', delay: '-5.5s', drift: '16px', opacity: 0.52 },
];

export const LiveWallpaper: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{
        background:
          'linear-gradient(155deg, #0e60a8 0%, #09427a 34%, #062a52 68%, #041933 100%)',
      }}
    >
      {/* Full-Website Tilted Wall of AAA Game Cover Cards (RDR2, GTA V, Ghost of Tsushima, etc.) */}
      <div className="absolute -inset-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4 opacity-45 transform -rotate-3 scale-105">
        {BACKGROUND_GAME_CARDS.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            className="relative aspect-[16/9] rounded-xl overflow-hidden border border-sky-200/25 bg-[#08305a] shadow-[0_10px_28px_rgba(3,21,42,0.55)]"
          >
            <img
              src={src}
              alt=""
              referrerPolicy="no-referrer"
              loading={idx < 10 ? 'eager' : 'lazy'}
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
              className="w-full h-full object-cover object-center saturate-110 brightness-95"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#073664]/45 via-sky-500/10 to-sky-200/15" />
          </div>
        ))}
      </div>

      {/* Cohesive Summer-Blue Frost Atmospheric Wash for Crisp Foreground Readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10, 62, 114, 0.54) 0%, rgba(6, 40, 78, 0.64) 45%, rgba(4, 26, 52, 0.78) 100%)',
        }}
      />

      {/* Sunlit Azure Sky & Arctic Cyan Highlights */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 50% at 22% -5%, rgba(56, 189, 248, 0.30), transparent 65%), radial-gradient(ellipse 75% 45% at 85% 15%, rgba(125, 211, 252, 0.20), transparent 65%)',
        }}
      />

      {/* Crisp Multi-Layer Falling Snowflakes */}
      <div className="absolute inset-0 overflow-hidden">
        {SNOWFLAKES.map((flake, idx) => (
          <span
            key={idx}
            className="gp-snowflake absolute top-0 rounded-full bg-white shadow-[0_0_8px_rgba(224,242,254,0.85)]"
            style={
              {
                left: flake.left,
                width: `${flake.size}px`,
                height: `${flake.size}px`,
                '--snow-duration': flake.duration,
                '--snow-delay': flake.delay,
                '--snow-drift': flake.drift,
                '--snow-opacity': flake.opacity,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
};
