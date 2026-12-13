import React, { useState, useMemo } from 'react';
import { Gamepad2, Play, Search, Edit3, Share2, Check, Snowflake, Crown } from 'lucide-react';
import { Bundle, SiteSettings } from '../types/index.js';
import { useLiveEdit } from './live-edit/LiveEditContext.js';
import { shareBundleLink } from '../utils/shareBundle.js';

interface BundleGridProps {
  bundles: Bundle[];
  settings: SiteSettings;
  isAdmin?: boolean;
  onSelectBundle: (bundle: Bundle) => void;
  onOpenAdmin?: () => void;
}

const BUNDLE_ORDER_WEIGHT: Record<string, number> = {
  'bundle-40-games': 1,
  'bundle-50-games': 2,
  'bundle-100-games-1': 3,
  'bundle-full-unlock': 4,
  'bundle-steam-unlock': 5
};

function toCleanTitle(raw: string): string {
  // Format loud uppercase titles into clean editorial title case while keeping brand acronyms intact
  if (raw !== raw.toUpperCase()) return raw;
  return raw
    .toLowerCase()
    .split(' ')
    .map((word) => {
      if (['vip', 'pc', 'id', 'gta', 'dlc'].includes(word)) return word.toUpperCase();
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export const BundleGrid: React.FC<BundleGridProps> = ({
  bundles,
  isAdmin,
  onSelectBundle,
  onOpenAdmin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [shareToast, setShareToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: ''
  });

  const handleShareBundle = async (e: React.MouseEvent, bundle: Bundle) => {
    e.stopPropagation();
    const res = await shareBundleLink(bundle);
    if (res.copied || res.shared) {
      setShareToast({
        show: true,
        message: res.copied ? 'Bundle link copied!' : 'Bundle link shared!'
      });
      setTimeout(() => setShareToast({ show: false, message: '' }), 2600);
    }
  };

  const orderedBundles = useMemo(() => {
    return [...bundles].sort((a, b) => {
      const wa = BUNDLE_ORDER_WEIGHT[a.id];
      const wb = BUNDLE_ORDER_WEIGHT[b.id];
      if (wa !== undefined && wb !== undefined) return wa - wb;
      if (wa !== undefined) return -1;
      if (wb !== undefined) return 1;
      return (a.gameCount || 0) - (b.gameCount || 0);
    });
  }, [bundles]);

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    orderedBundles.forEach((b) => {
      if (b.category) set.add(b.category);
    });
    return Array.from(set);
  }, [orderedBundles]);

  const filteredBundles = useMemo(() => {
    return orderedBundles.filter((bundle) => {
      const matchCat =
        selectedCategory === 'All' || bundle.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchCat;

      const matchTitle = bundle.title.toLowerCase().includes(query);
      const matchDesc = bundle.shortDescription.toLowerCase().includes(query);
      const matchItems = bundle.includedItems.some((item) =>
        item.toLowerCase().includes(query)
      );

      return matchCat && (matchTitle || matchDesc || matchItems);
    });
  }, [orderedBundles, selectedCategory, searchQuery]);

  const { isLiveEditMode, openBundleQuickEdit, getEffectiveBundle } = useLiveEdit();

  return (
    <section id="bundles" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
      {/* Share Toast Notification */}
      {shareToast.show && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-[#072546] border border-sky-200/30 text-white font-medium text-xs sm:text-sm shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{shareToast.message}</span>
        </div>
      )}

      {/* Editorial Header */}
      <div className="mb-6 sm:mb-7 max-w-2xl">
        <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
          <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(3,20,40,0.65)]">
            Game Bundles
          </h1>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 tracking-wide">
            <Snowflake className="w-3.5 h-3.5 text-sky-300 shrink-0" />
            <span>Frost Sale · Flat 50% OFF</span>
          </span>
        </div>
        <p className="text-sm text-sky-100/80 leading-relaxed">
          Browse all curated PC game vaults. Click any bundle to view the included games or preview video and message us on <span className="text-white font-semibold">WhatsApp Business</span> to claim 50% OFF.
        </p>
      </div>

      {/* Search Input */}
      <div className="relative w-full max-w-sm mb-4">
        <Search className="w-4 h-4 text-sky-300/80 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search bundles or games (RDR 2, GTA V...)..."
          className="w-full pl-10 pr-8 py-2.5 rounded-lg bg-[#072546]/85 backdrop-blur-md border border-sky-200/25 text-sm text-white placeholder-sky-200/50 focus:outline-none focus:border-sky-300 transition-colors"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-sky-200 hover:text-white cursor-pointer"
          >
            ✕
          </button>
        )}
      </div>

      {/* Category Filter Pills */}
      {categories.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-7 scrollbar-none">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-sky-400 border-sky-200 text-slate-950 shadow-sm'
                    : 'bg-[#072443]/85 border-sky-200/20 text-sky-100 hover:text-white hover:bg-[#0b335c]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Bundles Grid */}
      {filteredBundles.length === 0 ? (
        <div className="bg-[#072443]/85 backdrop-blur-md rounded-xl p-10 text-center max-w-md mx-auto my-8 border border-sky-200/20">
          <Gamepad2 className="w-9 h-9 text-sky-300 mx-auto mb-3" />
          <h3 className="text-base font-semibold text-white mb-1">No Bundles Found</h3>
          <p className="text-xs text-sky-100/75 mb-4">
            {searchQuery
              ? `No bundles matching "${searchQuery}". Try another keyword.`
              : 'No gaming bundles are currently active.'}
          </p>
          {isAdmin && onOpenAdmin && (
            <button
              onClick={onOpenAdmin}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-sky-400 text-slate-950 hover:bg-sky-300 transition-colors cursor-pointer"
            >
              Add Bundle in Admin
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {filteredBundles.map((rawBundle) => {
            const bundle = getEffectiveBundle(rawBundle);
            const displayTitle = toCleanTitle(bundle.title);
            const isListOnly = bundle.id === 'bundle-40-games' || bundle.id === 'bundle-50-games';
            const isVipGolden = bundle.id === 'bundle-steam-unlock';
            const hasVideo = Boolean(bundle.videoPreview) && !isListOnly;
            const gamesLabel =
              bundle.gameCount > 1
                ? `${bundle.gameCount.toLocaleString('en-IN')} Games`
                : isVipGolden
                  ? 'VIP Unlimited'
                  : bundle.category || 'Unlimited Steam';

            return (
              <div
                key={bundle.id}
                onClick={() => onSelectBundle(bundle)}
                className={`group rounded-xl overflow-hidden flex flex-col relative transition-all duration-200 hover:-translate-y-0.5 cursor-pointer backdrop-blur-md ${
                  isVipGolden
                    ? 'bg-gradient-to-br from-[#3a2806] via-[#221704] to-[#110c02] hover:from-[#4b3409] hover:via-[#2c1e05] hover:to-[#171003] border-2 border-amber-400/90 hover:border-yellow-300 shadow-[0_0_32px_rgba(245,158,11,0.35)] hover:shadow-[0_0_44px_rgba(251,191,36,0.5)] ring-1 ring-amber-300/40'
                    : 'bg-[#072342]/88 hover:bg-[#092d54]/94 border border-sky-200/22 hover:border-sky-300/55 shadow-[0_12px_30px_rgba(3,20,42,0.5)]'
                }`}
              >
                {/* Golden VIP Top Metallic Rim */}
                {isVipGolden && (
                  <div className="h-1 w-full bg-gradient-to-r from-amber-600 via-yellow-200 to-amber-500 shrink-0" />
                )}

                {/* Live Edit Trigger */}
                {isLiveEditMode && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openBundleQuickEdit(bundle);
                    }}
                    className="absolute top-2 right-2 z-30 px-2 py-1 rounded-md bg-amber-500 hover:bg-amber-400 text-black text-[10px] font-bold flex items-center gap-1 shadow cursor-pointer"
                    title="Edit bundle"
                  >
                    <Edit3 className="w-2.5 h-2.5" />
                    <span>Edit</span>
                  </button>
                )}

                {/* Clean 16:9 Artwork Header */}
                <div className="relative aspect-[16/9] overflow-hidden bg-[#04182e]">
                  <img
                    src={bundle.coverImage}
                    alt={displayTitle}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';
                    }}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                    loading="lazy"
                  />

                  {/* Subtle warm golden sheen & VIP Crown Seal for Unlimited Steam Bundle */}
                  {isVipGolden && (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-t from-[#211604]/85 via-amber-500/10 to-yellow-300/15 pointer-events-none" />
                      <div className="absolute top-2 left-2 z-20 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 text-amber-950 text-[9px] sm:text-[10px] font-black uppercase tracking-wider shadow-lg border border-yellow-100/80">
                        <Crown className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-900 text-amber-950 shrink-0" />
                        <span>VIP GOLD</span>
                      </div>
                    </>
                  )}

                  {/* Subtle hover affordance */}
                  <div className="absolute inset-0 flex items-center justify-center bg-[#041b33]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${
                        isVipGolden
                          ? 'bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-500 text-amber-950 ring-2 ring-yellow-100/70'
                          : 'bg-sky-300 text-slate-950'
                      }`}
                    >
                      {hasVideo ? (
                        <Play className={`w-4 h-4 ml-0.5 ${isVipGolden ? 'fill-amber-950' : 'fill-slate-950'}`} />
                      ) : (
                        <Gamepad2 className="w-4 h-4 text-slate-950" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Clean Two-Line Card Footer */}
                <div className="p-3 sm:p-4 flex flex-col justify-between flex-1">
                  <h2
                    className={`text-xs sm:text-[15px] truncate leading-snug ${
                      isVipGolden
                        ? 'font-extrabold text-amber-200 group-hover:text-yellow-100'
                        : 'font-semibold text-white group-hover:text-sky-200'
                    }`}
                  >
                    {displayTitle}
                  </h2>

                  <div className="mt-1.5 flex items-center justify-between gap-1.5">
                    <div
                      className={`flex items-center gap-1.5 text-[11px] sm:text-xs truncate min-w-0 ${
                        isVipGolden ? 'text-amber-200/90' : 'text-sky-100/75'
                      }`}
                    >
                      {isVipGolden ? (
                        <Crown className="w-3 h-3 text-yellow-300 fill-amber-400 shrink-0" />
                      ) : hasVideo ? (
                        <Play className="w-3 h-3 text-sky-300 fill-sky-300 shrink-0" />
                      ) : (
                        <Gamepad2 className="w-3 h-3 text-sky-300 shrink-0" />
                      )}
                      <span className={`font-medium shrink-0 ${isVipGolden ? 'text-yellow-300 font-bold' : 'text-sky-300'}`}>
                        50% OFF
                      </span>
                      <span aria-hidden="true" className={isVipGolden ? 'text-amber-500/60' : 'text-sky-300/40'}>
                        ·
                      </span>
                      <span className="truncate">{gamesLabel}</span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => handleShareBundle(e, bundle)}
                      title="Share bundle link"
                      aria-label={`Share ${displayTitle}`}
                      className={`p-1.5 -mr-1 rounded-md transition-colors cursor-pointer shrink-0 ${
                        isVipGolden
                          ? 'text-amber-300/80 hover:text-yellow-100 hover:bg-amber-400/15'
                          : 'text-sky-200/65 hover:text-white hover:bg-sky-300/15'
                      }`}
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
