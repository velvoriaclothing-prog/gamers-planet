import React from 'react';
import { Link } from 'react-router-dom';
import {
  KeyRound,
  PhoneCall,
  ArrowRight,
  UserCheck,
  Check,
  Snowflake,
  Gamepad2,
  Laptop,
  Monitor,
  Search
} from 'lucide-react';
import { Bundle, SiteSettings } from '../types/index.js';
import { BundleGrid } from '../components/BundleGrid.js';
import { MosaicBackdrop } from '../components/MosaicBackdrop.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';

interface BundlesPageProps {
  bundles: Bundle[];
  settings: SiteSettings;
  isAdmin: boolean;
  onSelectBundle: (bundle: Bundle) => void;
  onOpenAdmin: () => void;
}

const FEATURED_GAME_STRIP = [
  {
    title: 'Red Dead Redemption 2',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg'
  },
  {
    title: 'Grand Theft Auto V',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/271590/header.jpg'
  },
  {
    title: 'Ghost of Tsushima',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg'
  },
  {
    title: 'Black Myth: Wukong',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg'
  },
  {
    title: 'Cyberpunk 2077',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg'
  },
  {
    title: 'ELDEN RING',
    image: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg'
  }
];

export const BundlesPage: React.FC<BundlesPageProps> = ({
  bundles,
  settings,
  isAdmin,
  onSelectBundle,
  onOpenAdmin
}) => {
  const vipChannelRedirect = getChannelRedirectInfo(settings, { actionType: 'vip_channel' });
  const singleGameRedirect = getChannelRedirectInfo(settings, { actionType: 'single' });

  const bundleCovers = React.useMemo(
    () => bundles.map((b) => b.coverImage).filter(Boolean),
    [bundles]
  );

  return (
    <div className="relative min-h-screen pb-16">
      {/* RDR2 & AAA Game Artwork Backdrop Blending Into Summer-Blue Snowy Sky */}
      <MosaicBackdrop extraCovers={bundleCovers} />

      {/* Main Showcase: Game Bundles Grid */}
      <BundleGrid
        bundles={bundles}
        settings={settings}
        isAdmin={isAdmin}
        onSelectBundle={onSelectBundle}
        onOpenAdmin={onOpenAdmin}
      />

      {/* Game-Artwork Secondary Service Cards + Single PC, PS4/PS5 & Mac Store Banners */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Single PC Games Banner */}
          <Link
            to="/pc-games"
            className="group relative overflow-hidden rounded-xl bg-[#072342]/88 backdrop-blur-xl border border-sky-300/30 hover:border-sky-300/65 p-5 flex flex-col justify-between gap-4 transition-all shadow-[0_14px_34px_rgba(3,20,42,0.5)]"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center shrink-0">
                <Monitor className="w-5 h-5 text-sky-300" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300">
                  Single PC Games · 600+ Titles
                </div>
                <h2 className="text-base font-bold text-white mt-0.5 group-hover:text-sky-200 transition-colors">
                  Browse Single PC Games
                </h2>
                <p className="text-xs text-sky-100/75 mt-1">
                  Pick individual PC games &amp; DM on WhatsApp to get instant access.
                </p>
              </div>
            </div>
            <div>
              <span className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-400 group-hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors">
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Browse PC Games</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </Link>

          {/* PS4 & PS5 Store Banner */}
          <Link
            to="/ps-games"
            className="group relative overflow-hidden rounded-xl bg-[#072342]/88 backdrop-blur-xl border border-sky-300/30 hover:border-sky-300/65 p-5 flex flex-col justify-between gap-4 transition-all shadow-[0_14px_34px_rgba(3,20,42,0.5)]"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center shrink-0">
                <Gamepad2 className="w-5 h-5 text-sky-300" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300">
                  PS4 &amp; PS5 Store · 183 Titles
                </div>
                <h2 className="text-base font-bold text-white mt-0.5 group-hover:text-sky-200 transition-colors">
                  Browse PS4 &amp; PS5 Catalogue
                </h2>
                <p className="text-xs text-sky-100/75 mt-1">
                  Instant 10-minute access (no CDs needed) &amp; live video call support.
                </p>
              </div>
            </div>
            <div>
              <span className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-400 group-hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors">
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Search PS Games</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </Link>

          {/* Mac Games Store Banner */}
          <Link
            to="/mac-games"
            className="group relative overflow-hidden rounded-xl bg-[#072342]/88 backdrop-blur-xl border border-sky-300/30 hover:border-sky-300/65 p-5 flex flex-col justify-between gap-4 transition-all shadow-[0_14px_34px_rgba(3,20,42,0.5)]"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center shrink-0">
                <Laptop className="w-5 h-5 text-sky-300" />
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-sky-300">
                  Mac Games · No Emulator
                </div>
                <h2 className="text-base font-bold text-white mt-0.5 group-hover:text-sky-200 transition-colors">
                  Browse 40 Tested Mac Games
                </h2>
                <p className="text-xs text-sky-100/75 mt-1">
                  Zero setup, 100% safe without virus, ready to play directly on Mac.
                </p>
              </div>
            </div>
            <div>
              <span className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-sky-400 group-hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors">
                <Search className="w-3.5 h-3.5 shrink-0" />
                <span>Browse Mac Games</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1: Unlimited Steam ID & Pass VIP Channel with RDR2 Game Artwork */}
          <div className="relative overflow-hidden bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 hover:border-sky-300/50 rounded-xl flex flex-col justify-between transition-all shadow-[0_14px_34px_rgba(3,20,42,0.5)]">
            <div className="relative h-32 sm:h-36 overflow-hidden bg-[#04182e]">
              <img
                src="https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg"
                alt="Red Dead Redemption 2"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#072342] via-[#072342]/45 to-sky-900/20" />
              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200">
                  <Snowflake className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  <span>VIP Frost Access · Lifetime ₹199</span>
                </span>
                <span className="text-xs text-sky-100/70">WhatsApp Business</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 pt-3 flex-1 flex flex-col justify-between gap-5">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-white">
                  Unlimited Steam ID &amp; Pass Channel
                </h2>
                <p className="text-xs sm:text-sm text-sky-100/75 mt-1.5 leading-relaxed">
                  Daily fresh Steam IDs &amp; passwords dropped straight into our VIP channel. One-time lifetime entry for ₹199.
                </p>

                <div className="mt-4 space-y-1.5 text-xs text-sky-100/90">
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Daily fresh Steam account drops</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Instant access to hundreds of top PC titles including RDR 2</span>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={vipChannelRedirect.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0b335c] hover:bg-[#104378] border border-sky-200/25 text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Message on WhatsApp (₹199)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Single PC Games on Demand with Ghost of Tsushima Artwork */}
          <div className="relative overflow-hidden bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 hover:border-sky-300/50 rounded-xl flex flex-col justify-between transition-all shadow-[0_14px_34px_rgba(3,20,42,0.5)]">
            <div className="relative h-32 sm:h-36 overflow-hidden bg-[#04182e]">
              <img
                src="https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg"
                alt="Ghost of Tsushima Director's Cut"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-80"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#072342] via-[#072342]/45 to-sky-900/20" />
              <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-sky-300">
                  Flat 50% OFF · Individual Titles
                </span>
                <span className="text-xs text-sky-100/70">WhatsApp Business</span>
              </div>
            </div>

            <div className="p-5 sm:p-6 pt-3 flex-1 flex flex-col justify-between gap-5">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-white">
                  Buy Any Single PC Game
                </h2>
                <p className="text-xs sm:text-sm text-sky-100/75 mt-1.5 leading-relaxed">
                  Looking for RDR 2 or one specific title? Message us on WhatsApp Business with the game name and claim 50% OFF.
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="p-3 rounded-lg bg-sky-300/10 border border-sky-200/18 flex items-start gap-2.5">
                    <KeyRound className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-white">Steam ID &amp; Pass</div>
                      <div className="text-[11px] text-sky-100/70">Ready-to-play login</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-lg bg-sky-300/10 border border-sky-200/18 flex items-start gap-2.5">
                    <UserCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-white">Personal Steam</div>
                      <div className="text-[11px] text-sky-100/70">Added to your account</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <a
                  href={singleGameRedirect.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />
                  <span>WhatsApp for Single Games (50% OFF)</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Featured AAA Game Cards Strip (RDR2, GTA V, Ghost of Tsushima, Wukong, Cyberpunk, Elden Ring) */}
        <div className="rounded-xl bg-[#072342]/80 backdrop-blur-xl border border-sky-200/20 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-200 uppercase tracking-wider">
              <Gamepad2 className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Blockbuster PC Titles Ready to Play</span>
            </div>
            <span className="text-[11px] text-sky-200/70 hidden sm:inline">Included across our vaults</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {FEATURED_GAME_STRIP.map((game) => (
              <div
                key={game.title}
                className="group relative aspect-[16/9] rounded-lg overflow-hidden border border-sky-200/20 bg-[#04182e]"
              >
                <img
                  src={game.image}
                  alt={game.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04172b]/90 via-[#04172b]/20 to-transparent flex items-end p-2">
                  <span className="text-[11px] font-semibold text-white truncate">
                    {game.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
