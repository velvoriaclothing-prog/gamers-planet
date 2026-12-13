import React from 'react';

const COLLAGE_COVERS = [
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg', // Red Dead Redemption 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg',  // GTA V
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg', // Ghost of Tsushima
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg', // Black Myth Wukong
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg', // Cyberpunk 2077
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg', // God of War Ragnarok
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg', // Elden Ring
  'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg', // Spider-Man 2
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg', // Forza Horizon 5
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg', // UNCHARTED
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1627720/header.jpg', // Lies of P
  'https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg', // God of War
];

interface MosaicBackdropProps {
  extraCovers?: string[];
}

export const MosaicBackdrop: React.FC<MosaicBackdropProps> = ({ extraCovers = [] }) => {
  const tiles = React.useMemo(() => {
    // Lead prominently with RDR2 + top covers + active bundle covers
    const merged = [
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
      ...COLLAGE_COVERS,
      ...extraCovers.filter(Boolean),
    ];
    const unique = Array.from(new Set(merged));
    const out: string[] = [];
    for (let i = 0; i < 18; i++) {
      out.push(unique[i % unique.length]);
    }
    return out;
  }, [extraCovers]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[380px] sm:h-[450px] overflow-hidden pointer-events-none select-none z-0"
    >
      {/* Angled RDR2 & AAA game cards strip blending cleanly into full-page wallpaper */}
      <div className="w-[115%] -ml-[7.5%] h-full grid grid-cols-3 sm:grid-cols-6 gap-2.5 sm:gap-3 opacity-50 scale-105 transform -skew-x-6">
        {tiles.map((src, idx) => (
          <div
            key={`${src}-${idx}`}
            className="relative overflow-hidden rounded-lg bg-[#08325d]/80 border border-sky-200/25 shadow-lg"
          >
            <img
              src={src}
              alt=""
              referrerPolicy="no-referrer"
              loading="eager"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
              className="w-full h-full object-cover object-center contrast-105 saturate-110"
            />
          </div>
        ))}
      </div>

      {/* Smooth summer-blue frost scrim that fades softly to transparent without any harsh black cutoff */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 48, 90, 0.45) 0%, rgba(7, 38, 72, 0.35) 38%, rgba(5, 30, 58, 0.48) 72%, transparent 100%)',
        }}
      />
    </div>
  );
};
