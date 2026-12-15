import React from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  Laptop,
  Gamepad2,
  Monitor,
  ArrowRight,
  Snowflake,
  Lock,
  Star,
  HelpCircle,
  PhoneCall
} from 'lucide-react';
import { Bundle, ReviewScreenshot, SiteSettings } from '../types/index.js';
import { MosaicBackdrop } from '../components/MosaicBackdrop.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';

interface HomePageProps {
  bundles: Bundle[];
  reviews: ReviewScreenshot[];
  settings: SiteSettings;
  onSelectBundle: (bundle: Bundle) => void;
}

interface StoreCardItem {
  id: string;
  to: string;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  coverImage: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STORE_SECTIONS: StoreCardItem[] = [
  {
    id: 'pc-bundles',
    to: '/bundles',
    kicker: '50% OFF · 40 to 60,000+ Games',
    title: 'PC Game Bundles',
    description:
      '40 Games, 50 Games Mega Vault, 1,000+ & 60,000+ PC Libraries plus VIP Unlimited Steam access.',
    ctaLabel: 'Open Bundles',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg',
    icon: Flame
  },
  {
    id: 'mac-games',
    to: '/mac-games',
    kicker: '40 Tested Titles · No Emulator',
    title: 'Mac Games',
    description:
      'Direct run on Mac with zero setup, without virus, 100% safe & tested. Ready to DM on WhatsApp.',
    ctaLabel: 'Open Mac Games',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg',
    icon: Laptop
  },
  {
    id: 'ps-games',
    to: '/ps-games',
    kicker: '183 Titles · PS4 & PS5',
    title: 'PS Games',
    description:
      'Complete A–Z PS4 & PS5 catalogue with instant 10-minute digital setup and live video call support.',
    ctaLabel: 'Open PS Games',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/header.jpg',
    icon: Gamepad2
  },
  {
    id: 'single-pc-games',
    to: '/pc-games',
    kicker: 'All Major to Minor Games · DM to Get',
    title: 'Single PC Games',
    description:
      'All major to minor PC games available (GTA 6 PC, GTA V Enhanced, Forza 6, Resident Evil Requiem, RDR 2 & more) — DM to get.',
    ctaLabel: 'Browse PC Games',
    coverImage: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg',
    icon: Monitor
  }
];

export const HomePage: React.FC<HomePageProps> = ({ bundles, settings }) => {
  const redirectInfo = getChannelRedirectInfo(settings, { actionType: 'dm' });
  const gta6Redirect = getChannelRedirectInfo(settings, {
    bundleTitle: 'GTA 6 PC (Grand Theft Auto VI)',
    actionType: 'single'
  });

  const backdropCovers = React.useMemo(
    () => bundles.map((b) => b.coverImage).filter(Boolean),
    [bundles]
  );

  return (
    <div className="relative min-h-screen pb-20">
      <MosaicBackdrop extraCovers={backdropCovers} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 space-y-10">
        {/* Editorial Storefront Header */}
        <section className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-sky-300">
            <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
            <span>Gamers Planet · Frost Store · 50% OFF</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance drop-shadow-[0_2px_12px_rgba(3,20,40,0.65)]">
            Choose Your Game Store
          </h1>
          <p className="text-sm sm:text-base text-sky-100/80 leading-relaxed max-w-2xl">
            Explore curated PC Game Bundles, Direct-Run Mac Games, PS4 &amp; PS5 Digital Titles, and Single PC Games (All Major to Minor Games Available). Click any card below to open its full catalogue.
          </p>
        </section>

        {/* 4 Main Store Cards Grid */}
        <section aria-label="Main Store Sections" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STORE_SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.id}
                to={section.to}
                className="group relative flex flex-col overflow-hidden rounded-xl bg-[#072342]/88 hover:bg-[#092d54]/94 backdrop-blur-xl border border-sky-200/22 hover:border-sky-300/60 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_14px_34px_rgba(3,20,42,0.5)]"
              >
                {/* 16:9 Game Artwork Header */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#04182e]">
                  <img
                    src={section.coverImage}
                    alt={section.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#072342] via-[#072342]/25 to-transparent" />
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-sky-200 drop-shadow truncate">
                      {section.kicker}
                    </span>
                    <div className="w-7 h-7 rounded-lg bg-sky-400/20 border border-sky-300/40 flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5 text-sky-200" />
                    </div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h2 className="text-lg font-bold text-white group-hover:text-sky-200 transition-colors">
                      {section.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-sky-100/75 leading-relaxed">
                      {section.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-sky-200/15 flex items-center justify-between gap-2 text-xs font-bold text-sky-300 group-hover:text-white transition-colors">
                    <span>{section.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            );
          })}
        </section>

        {/* Featured Spotlight: GTA 6 PC Available — DM to Get */}
        <section
          aria-label="GTA 6 PC Available"
          className="relative overflow-hidden rounded-2xl bg-[#072342]/92 backdrop-blur-xl border border-amber-300/40 shadow-[0_18px_45px_rgba(3,20,42,0.58)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="relative lg:col-span-5 aspect-[16/9] lg:aspect-auto lg:min-h-[240px] overflow-hidden bg-[#04182e]">
              <img
                src="https://image.api.playstation.com/vulcan/ap/rnd/202606/1819/f73cd287d6bbf6a95aa5a93f5a294a2614288a00af4dcdba.png"
                alt="Grand Theft Auto VI (GTA 6) PC"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.src =
                    'https://cdn.cloudflare.steamstatic.com/steam/apps/3240220/header.jpg';
                }}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#072342] via-[#072342]/20 to-transparent" />
            </div>

            <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-center gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-amber-300">
                  <Flame className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Featured Single PC Release · Available Now</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  GTA 6 PC Available — DM to Get
                </h2>
                <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed max-w-xl">
                  Grand Theft Auto VI (GTA 6) for PC is available now. Message us on WhatsApp Business for instant access, verified setup support, or view all major to minor titles in Single PC Games.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={gta6Redirect.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors shadow-[0_8px_24px_rgba(251,191,36,0.28)] whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />
                  <span>DM on WhatsApp to Get</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
                </a>

                <Link
                  to="/pc-games"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0b335c] hover:bg-[#104378] border border-sky-200/25 text-white font-semibold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Monitor className="w-4 h-4 text-sky-300 shrink-0" />
                  <span>Open Single PC Games</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Secondary Store Resources & Direct WhatsApp Support */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <Link
            to="/channels"
            className="group rounded-xl bg-[#072342]/84 hover:bg-[#092d54]/92 backdrop-blur-xl border border-sky-200/20 hover:border-sky-300/50 p-5 flex items-center justify-between gap-4 transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-300/35 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-sky-200 transition-colors">
                  VIP Channels &amp; Sites
                </h3>
                <p className="text-xs text-sky-100/70 mt-0.5">
                  Daily Steam ID drops &amp; lifetime links
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-300 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            to="/reviews"
            className="group rounded-xl bg-[#072342]/84 hover:bg-[#092d54]/92 backdrop-blur-xl border border-sky-200/20 hover:border-sky-300/50 p-5 flex items-center justify-between gap-4 transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-300/35 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-sky-200 transition-colors">
                  Customer Proof &amp; Reviews
                </h3>
                <p className="text-xs text-sky-100/70 mt-0.5">
                  Verified buyer deliveries &amp; feedback
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-300 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            to="/faq"
            className="group rounded-xl bg-[#072342]/84 hover:bg-[#092d54]/92 backdrop-blur-xl border border-sky-200/20 hover:border-sky-300/50 p-5 flex items-center justify-between gap-4 transition-all"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-400/15 border border-sky-300/35 flex items-center justify-center shrink-0">
                <HelpCircle className="w-5 h-5 text-sky-300" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white group-hover:text-sky-200 transition-colors">
                  FAQ &amp; Setup Guide
                </h3>
                <p className="text-xs text-sky-100/70 mt-0.5">
                  Instant access steps &amp; support hours
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-300 shrink-0 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </section>

        {/* Bottom Direct Support Bar */}
        <section className="rounded-2xl bg-[#072342]/88 backdrop-blur-xl border border-sky-200/22 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-base sm:text-lg font-bold text-white">
              Need Help Choosing a Game or Bundle?
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/75">
              Message us directly on WhatsApp Business for PC bundles, single PC titles, Mac direct-run games, or PS4/PS5 digital access.
            </p>
          </div>
          <a
            href={redirectInfo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0"
          >
            <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />
            <span>DM on WhatsApp</span>
          </a>
        </section>
      </div>
    </div>
  );
};
