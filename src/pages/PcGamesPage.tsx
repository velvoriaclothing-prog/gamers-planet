import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  PhoneCall,
  ArrowRight,
  Zap,
  ShieldCheck,
  KeyRound,
  UserCheck,
  Gamepad2,
  MessageSquare,
  Snowflake,
  ChevronDown
} from 'lucide-react';
import { SiteSettings } from '../types/index.js';
import { MosaicBackdrop } from '../components/MosaicBackdrop.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';
import { POPULAR_GAMES_CATALOG, CatalogGame } from '../data/popularGames.js';
import { BUNDLE_40_GAMES_LIST } from '../data/bundle40Games.js';
import { BUNDLE_50_GAMES_LIST } from '../data/bundle50Games.js';
import { NEW_GAMES_2020_2026 } from '../data/newGames2020_2026.js';

interface PcGamesPageProps {
  settings: SiteSettings;
}

type PcCategoryFilter =
  | 'all'
  | 'action'
  | 'open-world'
  | 'shooter'
  | 'racing-sports'
  | 'rpg-adventure'
  | 'horror-survival';

const CATEGORY_OPTIONS: { id: PcCategoryFilter; label: string }[] = [
  { id: 'all', label: 'All PC Games' },
  { id: 'open-world', label: 'Open World' },
  { id: 'action', label: 'Action' },
  { id: 'rpg-adventure', label: 'RPG & Adventure' },
  { id: 'shooter', label: 'Shooter' },
  { id: 'racing-sports', label: 'Racing & Sports' },
  { id: 'horror-survival', label: 'Horror & Survival' }
];

const FALLBACK_COVER = 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';
const PAGE_SIZE = 48;

function inferCategory(genre = ''): CatalogGame['category'] {
  const g = genre.toLowerCase();
  if (g.includes('horror') || g.includes('survival')) return 'horror-survival';
  if (g.includes('racing') || g.includes('sport') || g.includes('wrestling') || g.includes('football')) {
    return 'racing-sports';
  }
  if (g.includes('shooter') || g.includes('fps')) return 'shooter';
  if (g.includes('open world') || g.includes('crime') || g.includes('sandbox')) return 'open-world';
  if (g.includes('rpg') || g.includes('souls')) return 'rpg-adventure';
  return 'action';
}

function normalizeGameKey(title: string): string {
  return title
    .toLowerCase()
    .replace(/Δ/g, 'delta')
    .replace(/['’]/g, '')
    .replace(/\((pre-vault|olympic early access|complete pc|v1\.0 complete|pc edition|2026 season edition|official ashes|remake deluxe|remastered)\)/gi, '')
    .replace(/pre-vault edition/gi, '')
    .replace(/[™®:—–\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const PcGamesPage: React.FC<PcGamesPageProps> = ({ settings }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<PcCategoryFilter>('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Merge 2020-2026 blockbuster catalog + bundle lists + full 600+ catalog, newest first
  const allPcGames = useMemo<CatalogGame[]>(() => {
    const map = new Map<string, CatalogGame>();

    // 1. Prioritize curated 2024-2026 releases first so releaseYear and Steam CDN covers are accurate
    NEW_GAMES_2020_2026.forEach((game) => {
      const key = normalizeGameKey(game.title);
      if (!map.has(key)) {
        map.set(key, game);
      }
    });

    // 2. Add 40 & 50 blockbuster bundle entries not yet added
    [...BUNDLE_40_GAMES_LIST, ...BUNDLE_50_GAMES_LIST].forEach((item, idx) => {
      const key = normalizeGameKey(item.title);
      if (!map.has(key)) {
        map.set(key, {
          id: `pc-bundle-title-${idx}-${key.replace(/\s+/g, '-')}`,
          title: item.title,
          genre: item.genre || 'PC Blockbuster',
          category: inferCategory(item.genre),
          releaseYear: 2024,
          popular: true,
          coverImage: item.coverImage,
          description: `${item.title} available as a single PC game with verified access.`,
          steamAvailable: true,
          includedIn399Bundle: true
        });
      }
    });

    // 3. Add full 610+ catalog (2018-2025)
    POPULAR_GAMES_CATALOG.forEach((game) => {
      const key = normalizeGameKey(game.title);
      if (!map.has(key)) {
        map.set(key, game);
      }
    });

    // Sort newest releaseYear -> oldest, and popular titles first inside each year
    return Array.from(map.values()).sort((a, b) => {
      const yearDiff = (b.releaseYear || 2020) - (a.releaseYear || 2020);
      if (yearDiff !== 0) return yearDiff;
      const popDiff = Number(Boolean(b.popular)) - Number(Boolean(a.popular));
      if (popDiff !== 0) return popDiff;
      return 0;
    });
  }, []);

  const pcBackdropCovers = useMemo(
    () => [
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/3017860/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/3159330/header.jpg'
    ],
    []
  );

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return allPcGames.filter((game) => {
      if (selectedCategory !== 'all' && game.category !== selectedCategory) {
        return false;
      }
      if (query) {
        const matchTitle = game.title.toLowerCase().includes(query);
        const matchGenre = game.genre.toLowerCase().includes(query);
        const matchFranchise = game.franchise?.toLowerCase().includes(query);
        const matchAlias = game.aliases?.some((a) => a.toLowerCase().includes(query));
        return Boolean(matchTitle || matchGenre || matchFranchise || matchAlias);
      }
      return true;
    });
  }, [allPcGames, searchQuery, selectedCategory]);

  const visibleGames = useMemo(
    () => filteredGames.slice(0, visibleCount),
    [filteredGames, visibleCount]
  );

  const dmRedirect = getChannelRedirectInfo(settings, {
    bundleTitle: 'Single PC Game Inquiry',
    actionType: 'single'
  });

  const handleCategoryChange = (cat: PcCategoryFilter) => {
    setSelectedCategory(cat);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <div className="relative min-h-screen pb-20">
      <MosaicBackdrop extraCovers={pcBackdropCovers} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-6">
        {/* Hero Header Card */}
        <section className="relative overflow-hidden rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/25 p-5 sm:p-7 shadow-[0_18px_45px_rgba(3,20,42,0.55)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span>Gamers Planet · Single PC Games</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                Single PC Games — All Major to Minor Games Available
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
                All major to minor games available — browse blockbuster AAA launches to indie favorites and DM us on WhatsApp to get instant digital access at Flat 50% OFF.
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

          {/* Delivery & Access Options Strip */}
          <div className="mt-6 pt-5 border-t border-sky-200/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <KeyRound className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Steam ID &amp; Password</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Ready-to-play login option</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <UserCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Personal Steam Option</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Added directly to your account</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <Zap className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Instant 3–5 Min Delivery</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Fast activation via WhatsApp</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <ShieldCheck className="w-4 h-4 text-sky-200 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">100% Verified &amp; Tested</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Full customer setup support</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Category Filter Controls */}
        <section className="rounded-2xl bg-[#072342]/92 backdrop-blur-xl border border-sky-200/22 p-4 sm:p-5 space-y-3.5 shadow-[0_12px_32px_rgba(3,20,42,0.45)]">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-sky-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search all major to minor PC games (GTA V Enhanced, DOOM Dark Ages, Forza 6, Resident Evil Requiem, FC 26, Elden Ring)..."
                aria-label="Search single PC games"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#051b34] border border-sky-200/25 focus:border-sky-300 focus:outline-none text-sm text-white placeholder:text-sky-100/45 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-sky-200/70 hover:text-white hover:bg-sky-300/15 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <span className="text-xs font-medium text-sky-200/80 whitespace-nowrap tabular-nums text-right">
              Showing {visibleGames.length} of {filteredGames.length} games
            </span>
          </div>

          {/* Category Filter Row */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {CATEGORY_OPTIONS.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    active
                      ? 'bg-sky-400 border-sky-200 text-slate-950'
                      : 'bg-[#051b34]/90 border-sky-200/20 text-sky-100/80 hover:text-white hover:border-sky-300/40'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* PC Games Image Card Grid */}
        {visibleGames.length > 0 ? (
          <>
            <section
              aria-label="Available Single PC Games"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {visibleGames.map((game) => {
                const gameRedirect = getChannelRedirectInfo(settings, {
                  bundleTitle: `${game.title} (Single PC Game)`,
                  actionType: 'single'
                });

                return (
                  <div
                    key={game.id}
                    className="group relative flex flex-col overflow-hidden rounded-xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 hover:border-sky-300/60 transition-all duration-200 shadow-[0_12px_28px_rgba(3,20,42,0.48)] hover:-translate-y-0.5"
                  >
                    {/* 16:9 Artwork Header */}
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
                          Single PC Game
                        </span>
                        <span className="text-emerald-300 shrink-0">Available</span>
                      </div>
                    </div>

                    {/* Card Details & WhatsApp DM CTA */}
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3.5">
                      <div className="space-y-1">
                        <div className="text-[11px] text-sky-200/70 truncate">
                          {game.genre} · 50% OFF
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

            {/* Load More Button */}
            {visibleCount < filteredGames.length && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#072342]/92 hover:bg-[#0b335c] border border-sky-300/35 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <span>
                    Show More PC Games ({filteredGames.length - visibleCount} remaining)
                  </span>
                  <ChevronDown className="w-4 h-4 text-sky-300" />
                </button>
              </div>
            )}
          </>
        ) : (
          <section className="rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 p-8 sm:p-12 text-center space-y-4">
            <Gamepad2 className="w-10 h-10 text-sky-300 mx-auto" />
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-lg font-bold text-white">Can&apos;t see that PC title here?</h2>
              <p className="text-xs sm:text-sm text-sky-100/75">
                We carry 60,000+ Steam &amp; PC games beyond this preview list. DM us &ldquo;{searchQuery}&rdquo; on WhatsApp Business and we&apos;ll set you up immediately.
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
              Need Any Other Single PC Game?
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
              Send us the name of any PC or Steam title on WhatsApp Business — get Steam ID &amp; password or Personal Steam delivery within minutes at 50% OFF.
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
