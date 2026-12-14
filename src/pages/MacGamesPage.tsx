import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Cpu,
  Laptop,
  MessageSquare,
  Snowflake
} from 'lucide-react';
import { SiteSettings } from '../types/index.js';
import { MosaicBackdrop } from '../components/MosaicBackdrop.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';
import {
  MAC_GAMES_CATALOGUE,
  MAC_GAME_CATEGORIES,
  MacGameCategory
} from '../data/macGames.js';

interface MacGamesPageProps {
  settings: SiteSettings;
}

const FALLBACK_COVER = 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';

export const MacGamesPage: React.FC<MacGamesPageProps> = ({ settings }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | MacGameCategory>('ALL');

  const macBackdropCovers = useMemo(
    () => [
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1817070/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1659420/header.jpg'
    ],
    []
  );

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MAC_GAMES_CATALOGUE.filter((game) => {
      if (selectedCategory !== 'ALL' && game.category !== selectedCategory) {
        return false;
      }
      if (query) {
        return (
          game.title.toLowerCase().includes(query) ||
          game.category.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory]);

  const dmRedirect = getChannelRedirectInfo(settings, {
    bundleTitle: 'Mac Direct-Run Games',
    actionType: 'single'
  });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
  };

  return (
    <div className="relative min-h-screen pb-20">
      <MosaicBackdrop extraCovers={macBackdropCovers} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-6">
        {/* Hero Header Card */}
        <section className="relative overflow-hidden rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/25 p-5 sm:p-7 shadow-[0_18px_45px_rgba(3,20,42,0.55)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span>Gamers Planet · Mac Games Store</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Mac Games — Direct Run, No Emulator ({MAC_GAMES_CATALOGUE.length} Available)
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
                Play directly on Mac without any emulator. Zero setup, 100% safe without virus, and fully tested before delivery. Tap any game below to DM on WhatsApp and get it instantly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={dmRedirect.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors shadow-[0_8px_24px_rgba(56,189,248,0.28)] whitespace-nowrap shrink-0"
              >
                <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />
                <span>DM on WhatsApp to Get</span>
                <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
              </a>
            </div>
          </div>

          {/* Key Guarantees Strip */}
          <div className="mt-6 pt-5 border-t border-sky-200/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <Cpu className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Without Emulator</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Direct run on macOS</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <Zap className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Zero Setup Needed</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Install &amp; launch straight away</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">100% Safe · Without Virus</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Clean &amp; verified game files</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <CheckCircle2 className="w-4 h-4 text-sky-200 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Tested &amp; Available</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">DM on WhatsApp for instant access</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Category Filter Bar */}
        <section className="rounded-2xl bg-[#072342]/92 backdrop-blur-xl border border-sky-200/22 p-4 sm:p-5 space-y-4 shadow-[0_12px_32px_rgba(3,20,42,0.45)]">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-sky-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Mac games (e.g. GTA V, Red Dead, Elden Ring, Spider-Man, Cyberpunk)..."
                aria-label="Search Mac games"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#051b34] border border-sky-200/25 focus:border-sky-300 focus:outline-none text-sm text-white placeholder:text-sky-100/45 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-sky-200/70 hover:text-white hover:bg-sky-300/15 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <span className="text-xs font-medium text-sky-200/80 whitespace-nowrap tabular-nums text-right">
              {filteredGames.length} / {MAC_GAMES_CATALOGUE.length} available games
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                selectedCategory === 'ALL'
                  ? 'bg-sky-400 border-sky-200 text-slate-950'
                  : 'bg-[#051b34]/90 border-sky-200/20 text-sky-100/80 hover:text-white hover:border-sky-300/40'
              }`}
            >
              All Games ({MAC_GAMES_CATALOGUE.length})
            </button>
            {MAC_GAME_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    active
                      ? 'bg-sky-400 border-sky-200 text-slate-950'
                      : 'bg-[#051b34]/90 border-sky-200/20 text-sky-100/80 hover:text-white hover:border-sky-300/40'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* Mac Games Image Card Grid */}
        {filteredGames.length > 0 ? (
          <section
            aria-label="Available Mac Games"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
          >
            {filteredGames.map((game) => {
              const gameRedirect = getChannelRedirectInfo(settings, {
                bundleTitle: `${game.title} (Mac Direct Run)`,
                actionType: 'single'
              });

              return (
                <div
                  key={game.id}
                  className="group relative flex flex-col overflow-hidden rounded-xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 hover:border-sky-300/60 transition-all duration-200 shadow-[0_12px_28px_rgba(3,20,42,0.48)] hover:-translate-y-0.5"
                >
                  {/* 16:9 Game Artwork */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#04182e]">
                    <img
                      src={game.coverImage}
                      alt={game.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={(e) => {
                        const target = e.currentTarget;
                        if (target.dataset.fallbackApplied) return;
                        target.dataset.fallbackApplied = 'true';
                        target.src = FALLBACK_COVER;
                      }}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#072342] via-[#072342]/25 to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-semibold">
                      <span className="text-sky-200 drop-shadow truncate">
                        {game.badgeText}
                      </span>
                      <span className="text-emerald-300 shrink-0">Available</span>
                    </div>
                  </div>

                  {/* Card Details + Explicit DM on WhatsApp Button */}
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                    <div className="space-y-1">
                      <div className="text-[11px] text-sky-200/70">
                        {game.category} · 100% Safe &amp; Tested
                      </div>
                      <h2 className="text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-sky-200 transition-colors">
                        {game.title}
                      </h2>
                    </div>

                    <a
                      href={gameRedirect.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs transition-colors whitespace-nowrap shrink-0"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-slate-950 shrink-0" />
                      <span>DM on WhatsApp to Get</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </section>
        ) : (
          <section className="rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 p-8 sm:p-12 text-center space-y-4">
            <Laptop className="w-10 h-10 text-sky-300 mx-auto" />
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-lg font-bold text-white">No matching Mac game found</h2>
              <p className="text-xs sm:text-sm text-sky-100/75">
                Can&apos;t find &ldquo;{searchQuery}&rdquo; in this category? DM us on WhatsApp and we&apos;ll help you get the Mac direct-run version.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-xl bg-[#0b335c] hover:bg-[#104378] border border-sky-200/25 text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
              <a
                href={dmRedirect.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>DM on WhatsApp</span>
              </a>
            </div>
          </section>
        )}

        {/* Bottom Custom Request Strip */}
        <section className="rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-3xl">
            <h2 className="text-base sm:text-lg font-bold text-white">
              Need Any Mac Game Direct-Run Ready?
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
              Every Mac title listed above runs directly without an emulator, with zero setup, zero virus, and full testing before delivery. Message us on WhatsApp to get started.
            </p>
          </div>

          <a
            href={dmRedirect.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0b335c] hover:bg-[#104378] border border-sky-200/25 text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>DM on WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-sky-200 shrink-0" />
          </a>
        </section>
      </div>
    </div>
  );
};
