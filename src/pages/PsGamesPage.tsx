import React, { useState, useMemo } from 'react';
import {
  Search,
  X,
  PhoneCall,
  ArrowRight,
  Clock,
  ShieldCheck,
  Video,
  Zap,
  MessageSquare,
  AlertCircle,
  Gamepad2,
  Snowflake
} from 'lucide-react';
import { SiteSettings } from '../types/index.js';
import { MosaicBackdrop } from '../components/MosaicBackdrop.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';
import {
  PS_GAMES_CATALOGUE,
  PS_LETTER_GROUPS,
  PsLetterGroup
} from '../data/psGames.js';

interface PsGamesPageProps {
  settings: SiteSettings;
}

type PlatformFilter = 'ALL' | 'PS5' | 'PS4';

const FALLBACK_COVER = 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';

export const PsGamesPage: React.FC<PsGamesPageProps> = ({ settings }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<'ALL' | PsLetterGroup>('ALL');
  const [platformFilter, setPlatformFilter] = useState<PlatformFilter>('ALL');

  const psBackdropCovers = useMemo(
    () => [
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2358720/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1888930/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2531310/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg',
      'https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg'
    ],
    []
  );

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PS_GAMES_CATALOGUE.filter((game) => {
      if (selectedGroup !== 'ALL' && game.group !== selectedGroup) {
        return false;
      }
      if (platformFilter === 'PS5' && !game.platform.includes('PS5')) {
        return false;
      }
      if (platformFilter === 'PS4' && !game.platform.includes('PS4')) {
        return false;
      }
      if (query) {
        return (
          game.title.toLowerCase().includes(query) ||
          game.platform.toLowerCase().includes(query) ||
          game.group.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [searchQuery, selectedGroup, platformFilter]);

  const generalDmRedirect = getChannelRedirectInfo(settings, {
    bundleTitle: 'PS4 / PS5 Game Request',
    actionType: 'single'
  });

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedGroup('ALL');
    setPlatformFilter('ALL');
  };

  return (
    <div className="relative min-h-screen pb-20">
      <MosaicBackdrop extraCovers={psBackdropCovers} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 space-y-6">
        {/* Hero Header Card */}
        <section className="relative overflow-hidden rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/25 p-5 sm:p-7 shadow-[0_18px_45px_rgba(3,20,42,0.55)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
                <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                <span>GAMERS PLANET · PS4 &amp; PS5 CATALOGUE</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                PS4 &amp; PS5 Game Store ({PS_GAMES_CATALOGUE.length} Titles A–Z)
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
                Instant 10-minute digital delivery with account ownership &amp; verification details and live video call support during purchase. Search any PS4 or PS5 game below and message us directly.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={generalDmRedirect.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors shadow-[0_8px_24px_rgba(56,189,248,0.28)]"
              >
                <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />
                <span>DM for Any Game</span>
                <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
              </a>
            </div>
          </div>

          {/* Store Highlights + Support Timings */}
          <div className="mt-6 pt-5 border-t border-sky-200/15 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <Zap className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Instant 10-Minute Access</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">No CDs needed · Digital setup</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Account Verification</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Full ownership &amp; verified details</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <Video className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Live Video Call Support</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">Guided setup during purchase</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-300/10 border border-sky-200/18">
              <Clock className="w-4 h-4 text-sky-200 shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-semibold text-white">Support Timings</div>
                <div className="text-[11px] text-sky-100/75 mt-0.5">
                  11:59 AM – 3:00 PM · 4:00 PM – 10:00 PM (Chat)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & A-Z Filter Controls */}
        <section className="rounded-2xl bg-[#072342]/92 backdrop-blur-xl border border-sky-200/22 p-4 sm:p-5 space-y-4 shadow-[0_12px_32px_rgba(3,20,42,0.45)]">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-sky-300 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search PS4 & PS5 games (e.g. GTA, Spider-Man, God of War, FC 26, RDR2)..."
                aria-label="Search PS4 and PS5 games"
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

            {/* Platform Segmented Filter + Result Counter */}
            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
              <div className="inline-flex p-1 rounded-xl bg-[#051b34] border border-sky-200/20">
                {(['ALL', 'PS5', 'PS4'] as PlatformFilter[]).map((platform) => {
                  const active = platformFilter === platform;
                  return (
                    <button
                      key={platform}
                      type="button"
                      onClick={() => setPlatformFilter(platform)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-sky-400 text-slate-950'
                          : 'text-sky-100/75 hover:text-white'
                      }`}
                    >
                      {platform === 'ALL' ? 'All Consoles' : platform}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs font-medium text-sky-200/80 whitespace-nowrap">
                {filteredGames.length} / {PS_GAMES_CATALOGUE.length} games
              </span>
            </div>
          </div>

          {/* A-Z Letter Group Filter Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedGroup('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                selectedGroup === 'ALL'
                  ? 'bg-sky-400 border-sky-200 text-slate-950'
                  : 'bg-[#051b34]/90 border-sky-200/20 text-sky-100/80 hover:text-white hover:border-sky-300/40'
              }`}
            >
              All (A–Z)
            </button>
            {PS_LETTER_GROUPS.map((group) => {
              const active = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedGroup(group)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                    active
                      ? 'bg-sky-400 border-sky-200 text-slate-950'
                      : 'bg-[#051b34]/90 border-sky-200/20 text-sky-100/80 hover:text-white hover:border-sky-300/40'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>
        </section>

        {/* Games Image Card Grid */}
        {filteredGames.length > 0 ? (
          <section
            aria-label="PS4 and PS5 Game Cards"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
          >
            {filteredGames.map((game) => {
              const gameRedirect = getChannelRedirectInfo(settings, {
                bundleTitle: `${game.title} (${game.platform})`,
                actionType: 'single'
              });

              return (
                <a
                  key={game.id}
                  href={gameRedirect.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col overflow-hidden rounded-xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 hover:border-sky-300/60 transition-all duration-200 shadow-[0_12px_28px_rgba(3,20,42,0.48)] hover:-translate-y-0.5"
                >
                  {/* 16:9 Cover Artwork */}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-[#072342] via-[#072342]/20 to-transparent" />
                    <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-[11px] font-bold tracking-wide uppercase text-sky-200 drop-shadow">
                        {game.platform}
                      </span>
                      <span className="text-[10px] font-semibold text-sky-100/75">
                        {game.group}
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-3">
                    <h2 className="text-xs sm:text-sm font-bold text-white leading-snug line-clamp-2 group-hover:text-sky-200 transition-colors">
                      {game.title}
                    </h2>

                    <div className="pt-2 border-t border-sky-200/12 flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold text-emerald-300 group-hover:text-emerald-200">
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">Check Availability</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-sky-300 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </a>
              );
            })}
          </section>
        ) : (
          <section className="rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 p-8 sm:p-12 text-center space-y-4">
            <Gamepad2 className="w-10 h-10 text-sky-300 mx-auto" />
            <div className="space-y-1.5 max-w-md mx-auto">
              <h2 className="text-lg font-bold text-white">No matching PS4 / PS5 game found</h2>
              <p className="text-xs sm:text-sm text-sky-100/75">
                Can&apos;t see &ldquo;{searchQuery}&rdquo; in this filter? Message us directly on WhatsApp Business for any custom PS4 or PS5 game request.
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
                href={generalDmRedirect.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>DM to Request Game</span>
              </a>
            </div>
          </section>
        )}

        {/* Store Policy & Custom Request Footer Box */}
        <section className="rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Important Notes &amp; Store Policy</span>
            </div>
            <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
              Game availability may change. Please message us for game availability and details. Kindly message when you are genuinely interested in purchasing.
            </p>
          </div>

          <a
            href={generalDmRedirect.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0b335c] hover:bg-[#104378] border border-sky-200/25 text-white font-semibold text-xs sm:text-sm transition-colors shrink-0"
          >
            <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>DM for Any Other Game Requests</span>
            <ArrowRight className="w-4 h-4 text-sky-200 shrink-0" />
          </a>
        </section>
      </div>
    </div>
  );
};
