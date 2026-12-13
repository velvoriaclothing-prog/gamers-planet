import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Share2,
  Check,
  Gamepad2,
  CheckCircle2,
  ShieldCheck,
  Zap,
  SkipForward,
  SkipBack,
  Video,
  PhoneCall,
  ArrowRight,
  Lock,
  Snowflake,
  Search,
  Image as ImageIcon,
  ListFilter,
  MessageCircle
} from 'lucide-react';
import { Bundle, SiteSettings } from '../types/index.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';
import { shareBundleLink } from '../utils/shareBundle.js';
import { BUNDLE_50_GAMES_LIST } from '../data/bundle50Games.js';
import { BUNDLE_40_GAMES_LIST } from '../data/bundle40Games.js';

interface SingleBundlePageProps {
  bundles: Bundle[];
  settings: SiteSettings;
  isAdmin: boolean;
  onOpenAdmin?: () => void;
}

function getYouTubeEmbed(url?: string): string | null {
  if (!url) return null;
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/))([\w-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}?autoplay=1&mute=0&rel=0` : null;
}

function toCleanTitle(raw: string): string {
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

export const SingleBundlePage: React.FC<SingleBundlePageProps> = ({
  bundles,
  settings
}) => {
  const { bundleId } = useParams<{ bundleId: string }>();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shareToast, setShareToast] = useState<{ show: boolean; message: string }>({
    show: false,
    message: ''
  });
  const [securityNotice, setSecurityNotice] = useState<{ show: boolean; message: string }>({
    show: false,
    message: ''
  });

  const showProtectedNotice = () => {
    setSecurityNotice({
      show: true,
      message: 'Vault Protection: Video downloading is disabled.'
    });
    setTimeout(() => setSecurityNotice({ show: false, message: '' }), 2800);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        showProtectedNotice();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const resolvedBundle = React.useMemo(() => {
    if (!bundleId) return bundles[0] || null;
    const cleanParam = bundleId.toLowerCase().trim();

    let found = bundles.find((b) => b.id.toLowerCase() === cleanParam);
    if (found) return found;

    found = bundles.find(
      (b) => b.id.toLowerCase().replace(/^bundle-/, '') === cleanParam.replace(/^bundle-/, '')
    );
    if (found) return found;

    found = bundles.find((b) => {
      const slug = b.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      return slug === cleanParam || slug.includes(cleanParam) || cleanParam.includes(slug);
    });
    if (found) return found;

    return bundles[0] || null;
  }, [bundleId, bundles]);

  const bundle = resolvedBundle;

  const getPlaylist = (): string[] => {
    // 40 & 50 Games Bundles have no video: when viewed, user sees games catalog directly
    if (
      bundle?.id === 'bundle-40-games' ||
      bundle?.id === '40-games' ||
      bundle?.id === 'bundle-50-games' ||
      bundle?.id === '50-games'
    ) {
      return [];
    }
    if (Array.isArray(bundle?.videoPlaylist) && bundle.videoPlaylist.length > 0) {
      const list = bundle.videoPlaylist
        .map((u) => (typeof u === 'string' ? u.trim() : ''))
        .filter(Boolean);
      if (list.length > 0) return list;
    }
    if (bundle?.videoPreview && bundle.videoPreview.trim().length > 0) {
      const parts = bundle.videoPreview
        .split(/[\n,;]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (parts.length > 0) return parts;
    }
    return [];
  };

  const playlist = getPlaylist();
  const hasVideo = playlist.length > 0;
  const [currentPartIndex, setCurrentPartIndex] = useState(0);
  const [mobileViewMode, setMobileViewMode] = useState<'names' | 'photos'>('names');
  const [gameSearchQuery, setGameSearchQuery] = useState('');

  useEffect(() => {
    setCurrentPartIndex(0);
    setGameSearchQuery('');
    setMobileViewMode('names');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [bundle?.id]);

  const effectiveGamesList = useMemo(() => {
    if (bundle?.gamesList && bundle.gamesList.length > 0) return bundle.gamesList;
    if (bundle?.id === 'bundle-40-games') return BUNDLE_40_GAMES_LIST;
    if (bundle?.id === 'bundle-50-games') return BUNDLE_50_GAMES_LIST;
    return null;
  }, [bundle]);

  const filteredGamesList = useMemo(() => {
    if (!effectiveGamesList) return [];
    if (!gameSearchQuery.trim()) return effectiveGamesList;
    const q = gameSearchQuery.toLowerCase().trim();
    return effectiveGamesList.filter((g) =>
      g.title.toLowerCase().includes(q) || (g.genre && g.genre.toLowerCase().includes(q))
    );
  }, [effectiveGamesList, gameSearchQuery]);

  const currentVideoUrl = playlist[currentPartIndex] || playlist[0];
  const ytEmbed = getYouTubeEmbed(currentVideoUrl);

  const handleVideoEnded = () => {
    if (playlist.length > 1) {
      setCurrentPartIndex((prev) => (prev + 1) % playlist.length);
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleNextPart = () => {
    if (playlist.length > 1) {
      setCurrentPartIndex((prev) => (prev + 1) % playlist.length);
    }
  };

  const handlePrevPart = () => {
    if (playlist.length > 1) {
      setCurrentPartIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    }
  };

  const handleShare = async () => {
    if (!bundle) return;
    const res = await shareBundleLink(bundle);
    if (res.copied || res.shared) {
      setShareToast({
        show: true,
        message: res.copied ? 'Direct bundle link copied!' : 'Bundle link shared!'
      });
      setTimeout(() => setShareToast({ show: false, message: '' }), 2800);
    }
  };

  if (!bundle) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-3">Bundle Not Found</h2>
        <p className="text-zinc-400 text-sm mb-6">
          The bundle link you followed may have expired or is no longer active.
        </p>
        <Link
          to="/bundles"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-sky-400 text-slate-950 text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Browse All Bundles</span>
        </Link>
      </div>
    );
  }

  const displayTitle = toCleanTitle(bundle.title);
  const redirectInfo = getChannelRedirectInfo(settings, {
    bundleTitle: bundle.title,
    actionType: 'purchase'
  });

  return (
    <div className="relative z-10 min-h-screen pb-28 lg:pb-16">
      {/* Toasts */}
      {shareToast.show && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-[#072647] border border-sky-200/25 text-white font-medium text-xs sm:text-sm shadow-2xl flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{shareToast.message}</span>
        </div>
      )}

      {securityNotice.show && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-[#092b4f] border border-sky-300/40 text-sky-100 font-medium text-xs sm:text-sm shadow-2xl flex items-center gap-2">
          <Lock className="w-4 h-4 text-sky-300" />
          <span>{securityNotice.message}</span>
        </div>
      )}

      {/* Sub-navigation bar */}
      <div className="border-b border-sky-200/15 bg-[#051e3a]/88 backdrop-blur-xl sticky top-16 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          <Link
            to="/bundles"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sky-100 hover:text-white bg-[#08294c] hover:bg-[#0c3664] border border-sky-200/20 text-xs font-medium transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Bundles</span>
          </Link>

          <div className="truncate text-xs text-sky-200/80 hidden sm:block max-w-[300px]">
            {displayTitle}
          </div>

          <button
            onClick={handleShare}
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#08294c] hover:bg-[#0c3664] border border-sky-200/20 text-sky-100 text-xs font-medium transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-sky-300" />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 py-5 sm:py-8">
        <div className="rounded-2xl overflow-hidden border border-sky-200/25 bg-[#06203d]/92 backdrop-blur-xl shadow-2xl">
          {hasVideo ? (
            <>
              {/* Protected Video Player */}
          <div
            onContextMenu={(e) => {
              e.preventDefault();
              e.stopPropagation();
              showProtectedNotice();
              return false;
            }}
            onDragStart={(e) => {
              e.preventDefault();
              return false;
            }}
            className="relative w-full aspect-video max-h-[62vh] bg-black overflow-hidden flex items-center justify-center select-none protected-video-shield"
          >
            {ytEmbed ? (
              <iframe
                src={ytEmbed}
                title={`${displayTitle} Walkthrough Video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0 aspect-video"
              />
            ) : (
              <video
                ref={videoRef}
                key={`${bundle.id}-${currentPartIndex}-${currentVideoUrl}`}
                src={currentVideoUrl}
                poster={bundle.coverImage}
                controls
                controlsList="nodownload noremoteplayback noplaybackrate"
                disablePictureInPicture
                disableRemotePlayback
                autoPlay
                muted
                playsInline
                preload="auto"
                draggable={false}
                onDragStart={(e) => {
                  e.preventDefault();
                  return false;
                }}
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  showProtectedNotice();
                  return false;
                }}
                onEnded={handleVideoEnded}
                className="w-full h-full max-h-[62vh] object-contain bg-black select-none pointer-events-auto"
              >
                Your browser does not support the video tag.
              </video>
            )}

            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 flex items-center gap-2 pointer-events-none">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#04182e]/85 backdrop-blur-md border border-sky-200/20 text-sky-100 text-[11px] font-medium">
                <Video className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                <span>Bundle Preview Video</span>
              </div>
              {playlist.length > 1 && (
                <div className="px-2 py-1 rounded-md bg-[#04182e]/85 backdrop-blur-md border border-sky-200/20 text-sky-100 text-[11px] font-medium">
                  Part {currentPartIndex + 1}/{playlist.length}
                </div>
              )}
            </div>

            <div className="absolute bottom-3 right-3 z-20 pointer-events-none flex items-center gap-1 px-2 py-0.5 rounded bg-[#04182e]/80 border border-sky-200/15 text-[10px] text-sky-200/80 select-none">
              <Lock className="w-2.5 h-2.5 text-sky-300 shrink-0" />
              <span>Protected Stream</span>
            </div>
          </div>

          {/* Playlist Bar */}
          {playlist.length > 1 && (
            <div className="bg-[#08294c] border-b border-sky-200/15 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-sky-100/80 font-medium flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Part {currentPartIndex + 1} of {playlist.length} · Auto-advances</span>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none">
                <button
                  type="button"
                  onClick={handlePrevPart}
                  className="p-1.5 rounded-md bg-sky-300/10 hover:bg-sky-300/20 text-sky-100 border border-sky-200/20 cursor-pointer"
                >
                  <SkipBack className="w-3 h-3" />
                </button>

                {playlist.map((_, pIdx) => (
                  <button
                    key={pIdx}
                    type="button"
                    onClick={() => setCurrentPartIndex(pIdx)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer shrink-0 border ${
                      currentPartIndex === pIdx
                        ? 'bg-sky-400 text-slate-950 border-sky-200'
                        : 'bg-sky-300/10 text-sky-100 border-sky-200/20 hover:bg-sky-300/20'
                    }`}
                  >
                    Part {pIdx + 1}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={handleNextPart}
                  className="p-1.5 rounded-md bg-sky-300/10 hover:bg-sky-300/20 text-sky-100 border border-sky-200/20 cursor-pointer"
                >
                  <SkipForward className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}
            </>
          ) : (
            /* Clean Cover Banner for Bundles without Video (e.g. 40 & 50 Games Mega Bundle) */
            <div className="relative w-full overflow-hidden bg-gradient-to-b from-[#0b3866] via-[#07294d] to-[#06203d] border-b border-sky-200/20 p-5 sm:p-8">
              <div className="absolute inset-0 opacity-30 pointer-events-none overflow-hidden">
                <img
                  src={bundle.coverImage}
                  alt=""
                  className="w-full h-full object-cover blur-2xl scale-125"
                />
              </div>

              <div className="relative z-10 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-full sm:w-48 aspect-[16/10] sm:aspect-[16/9] rounded-xl overflow-hidden border border-sky-200/30 shadow-2xl shrink-0 bg-[#04182e]">
                  <img
                    src={bundle.coverImage}
                    alt={displayTitle}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-400/20 border border-sky-300/35 text-sky-200 text-xs font-semibold uppercase tracking-wider">
                    <Gamepad2 className="w-3.5 h-3.5 text-sky-300" />
                    <span>{bundle.badge || `${effectiveGamesList?.length || bundle.gameCount || 50} GAMES BUNDLE`}</span>
                  </div>

                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {displayTitle}
                  </h1>

                  <p className="text-xs sm:text-sm text-sky-100/80 line-clamp-2 max-w-2xl">
                    {bundle.shortDescription}
                  </p>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-1.5">
                    {bundle.id !== 'bundle-40-games' && bundle.id !== 'bundle-50-games' && bundle.price > 0 && (
                      <div className="flex items-baseline gap-2">
                        <span className="text-2xl sm:text-3xl font-black text-amber-300">
                          ₹{bundle.price.toLocaleString('en-IN')}
                        </span>
                        {bundle.originalPrice && bundle.originalPrice > bundle.price && (
                          <span className="text-sm text-sky-200/50 line-through">
                            ₹{bundle.originalPrice.toLocaleString('en-IN')}
                          </span>
                        )}
                        <span className="px-2.5 py-0.5 rounded text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                          FLAT 50% OFF
                        </span>
                      </div>
                    )}

                    <a
                      href={redirectInfo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Order on WhatsApp Business</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bundle Details Body */}
          <div className="p-5 sm:p-8 space-y-7">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 border-b border-sky-200/15 pb-6">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-medium text-sky-300">
                  <Snowflake className="w-3.5 h-3.5 text-sky-200 shrink-0" />
                  <span>Frost Special · Flat 50% OFF</span>
                  {bundle.category && (
                    <>
                      <span className="text-sky-200/40">·</span>
                      <span className="text-sky-100/75">{bundle.category}</span>
                    </>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
                  {displayTitle}
                </h1>

                <div className="flex items-center gap-2.5 text-xs text-sky-100/75 flex-wrap pt-1">
                  <span className="flex items-center gap-1.5 text-white font-medium">
                    <Gamepad2 className="w-4 h-4 text-sky-300" />
                    {bundle.gameCount > 1 ? `${bundle.gameCount.toLocaleString('en-IN')} Games` : 'Steam Unlock Feature'}
                  </span>
                  <span className="text-sky-200/40">·</span>
                  <span className="text-emerald-300">Instant Digital Delivery</span>
                  <span className="text-sky-200/40">·</span>
                  <span>Lifetime Access</span>
                </div>
              </div>

              <div className="shrink-0 p-3.5 rounded-xl border border-sky-200/20 bg-[#082a4e] text-left md:text-right">
                <div className="text-[11px] font-semibold text-sky-300 uppercase tracking-wider">
                  Flat 50% OFF Offer
                </div>
                <div className="text-sm font-semibold text-white mt-0.5">
                  Message on WhatsApp
                </div>
                <div className="text-xs text-emerald-300 mt-0.5">
                  WhatsApp Business
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                Bundle Overview
              </h2>
              <p className="text-zinc-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {bundle.fullDescription || bundle.shortDescription || 'Curated PC gaming bundle with lifetime access.'}
              </p>
            </div>

            {bundle.popularTitlesPreview && bundle.popularTitlesPreview.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                    Popular Titles Included
                  </h3>
                  <span className="text-xs text-zinc-500">Lifetime access</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {bundle.popularTitlesPreview.map((game, idx) => (
                    <div
                      key={idx}
                      className="group/pop relative rounded-lg overflow-hidden border border-white/[0.08] bg-zinc-900 aspect-[16/10]"
                    >
                      <img
                        src={game.coverImage}
                        alt={game.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover/pop:scale-105 transition-transform duration-300"
                        loading="lazy"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src =
                            bundle.coverImage || 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-2">
                        <span className="text-[11px] font-medium text-white line-clamp-1">
                          {game.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Dedicated 50+ Games Catalog Section (Desktop: Photos + Names / Mobile: Names Only with photo toggle) */}
            {effectiveGamesList && effectiveGamesList.length > 0 ? (
              <div className="space-y-4 pt-3 border-t border-sky-200/15">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Gamepad2 className="w-4 h-4 text-sky-300" />
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">
                        All Included Games ({effectiveGamesList.length} Titles)
                      </h3>
                    </div>
                    <p className="text-xs text-sky-100/75 mt-0.5">
                      <span className="hidden sm:inline">Official Steam AAA blockbusters with cover artwork & lifetime access.</span>
                      <span className="sm:hidden">Displaying clean names on mobile. Tap toggle to see photos.</span>
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto w-full sm:w-auto">
                    {/* In-bundle Game Search */}
                    <div className="relative flex-1 sm:flex-initial">
                      <Search className="w-3.5 h-3.5 text-sky-300/80 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={gameSearchQuery}
                        onChange={(e) => setGameSearchQuery(e.target.value)}
                        placeholder="Search game..."
                        className="w-full sm:w-44 pl-8 pr-3 py-1.5 rounded-lg bg-[#08294c] border border-sky-200/25 text-xs text-white placeholder-sky-200/50 focus:outline-none focus:border-sky-300"
                      />
                    </div>

                    {/* Mobile-only toggle between Names Only vs With Photos */}
                    <div className="flex sm:hidden items-center bg-[#08294c] rounded-lg p-0.5 border border-sky-200/25 shrink-0">
                      <button
                        type="button"
                        onClick={() => setMobileViewMode('names')}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                          mobileViewMode === 'names'
                            ? 'bg-sky-400 text-slate-950'
                            : 'text-sky-100/75 hover:text-white'
                        }`}
                      >
                        <ListFilter className="w-3 h-3" />
                        <span>Names</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setMobileViewMode('photos')}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors flex items-center gap-1 cursor-pointer ${
                          mobileViewMode === 'photos'
                            ? 'bg-sky-400 text-slate-950'
                            : 'text-sky-100/75 hover:text-white'
                        }`}
                      >
                        <ImageIcon className="w-3 h-3" />
                        <span>Photos</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* PC / Desktop View: Complete Grid of Game Cards with Photos and Names */}
                <div className="hidden sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {filteredGamesList.map((game, idx) => (
                    <div
                      key={idx}
                      className="group/card relative rounded-xl overflow-hidden border border-sky-200/20 bg-[#08284b] hover:border-sky-300/60 transition-all duration-200 shadow-md flex flex-col"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#04182e]">
                        <img
                          src={game.coverImage}
                          alt={game.title}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src =
                              bundle.coverImage || 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';
                          }}
                        />
                        <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-[#04182e]/85 backdrop-blur-sm border border-sky-200/20 text-[10px] font-mono text-sky-100">
                          #{idx + 1}
                        </div>
                        {game.genre && (
                          <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-[#04182e]/85 backdrop-blur-sm border border-sky-200/20 text-[9px] text-sky-100 font-medium">
                            {game.genre}
                          </div>
                        )}
                      </div>
                      <div className="p-3 flex-1 flex flex-col justify-between bg-[#08284b]">
                        <div className="text-xs font-semibold text-white line-clamp-2 leading-tight">
                          {game.title}
                        </div>
                        <div className="flex items-center gap-1.5 mt-2.5 text-[10px] text-emerald-300 font-medium">
                          <CheckCircle2 className="w-3 h-3 shrink-0" />
                          <span>Lifetime Steam Access</span>
                        </div>
                      </div>
                    </div>
                  ))}
                  {filteredGamesList.length === 0 && (
                    <div className="col-span-full py-8 text-center text-xs text-sky-200/60">
                      No game matched "{gameSearchQuery}". Try a different name.
                    </div>
                  )}
                </div>

                {/* Mobile Phones View: Names Only by Default (or Photos if switched) */}
                <div className="block sm:hidden">
                  {mobileViewMode === 'names' ? (
                    <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
                      {filteredGamesList.map((game, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-[#08294c] border border-sky-200/15 text-xs text-sky-50"
                        >
                          <div className="flex items-center gap-2 min-w-0 pr-2">
                            <span className="text-[10px] font-mono text-sky-300/70 w-5 shrink-0 text-right">
                              {idx + 1}.
                            </span>
                            <span className="font-medium text-white truncate text-xs">
                              {game.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-[10px] text-emerald-300 shrink-0 font-medium">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Verified</span>
                          </div>
                        </div>
                      ))}
                      {filteredGamesList.length === 0 && (
                        <div className="py-6 text-center text-xs text-sky-200/60">
                          No game matched "{gameSearchQuery}".
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2.5">
                      {filteredGamesList.map((game, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg overflow-hidden border border-sky-200/20 bg-[#08284b] flex flex-col"
                        >
                          <div className="relative aspect-[16/9] w-full bg-[#04182e] overflow-hidden">
                            <img
                              src={game.coverImage}
                              alt={game.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                (e.currentTarget as HTMLImageElement).src =
                                  bundle.coverImage || 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg';
                              }}
                            />
                            <div className="absolute top-1.5 left-1.5 px-1 py-0.5 rounded bg-[#04182e]/85 text-[9px] font-mono text-sky-100">
                              #{idx + 1}
                            </div>
                          </div>
                          <div className="p-2 flex-1 flex flex-col justify-between">
                            <div className="text-[11px] font-semibold text-white line-clamp-2 leading-tight">
                              {game.title}
                            </div>
                            <div className="flex items-center gap-1 mt-1 text-[9px] text-emerald-300 font-medium">
                              <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                              <span>Verified</span>
                            </div>
                          </div>
                        </div>
                      ))}
                      {filteredGamesList.length === 0 && (
                        <div className="col-span-2 py-6 text-center text-xs text-sky-200/60">
                          No game matched "{gameSearchQuery}".
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-200/75 mb-3">
                  Included In This Bundle ({bundle.includedItems?.length || 0})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(bundle.includedItems || []).map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#08294c] border border-sky-200/15 text-xs sm:text-sm text-sky-50"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-[#08294c] border border-sky-200/18 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 text-xs text-sky-100/85">
                <div className="font-semibold text-white">How to claim your 50% offer:</div>
                <p className="text-sky-100/75">
                  Message us on <span className="text-white font-medium">WhatsApp Business</span>, pay via UPI / GPay / PhonePe, and get instant setup access in 3–5 minutes.
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-1.5 text-xs text-emerald-300 font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Verified Setup</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-sky-200/15">
              <button
                onClick={handleShare}
                type="button"
                className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#092d54] hover:bg-[#0d3b6b] border border-sky-200/20 text-sky-50 text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-sky-300" />
                <span>Share Bundle Page Link</span>
              </button>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <Link
                  to="/bundles"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-[#092d54] hover:bg-[#0d3b6b] border border-sky-200/20 text-sky-100 text-xs sm:text-sm font-medium transition-colors text-center"
                >
                  Other Bundles
                </Link>

                <a
                  href={redirectInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shadow-lg shadow-sky-400/20"
                >
                  <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />
                  <span>Claim 50% OFF on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Action Bar (Compact <= 15% height) */}
      <div className="lg:hidden fixed bottom-12 left-0 right-0 z-30 bg-[#051e3a]/95 backdrop-blur-xl border-t border-sky-200/20 px-4 py-2.5">
        <div className="flex items-center justify-between gap-3 max-w-lg mx-auto">
          <div className="min-w-0">
            <div className="text-[10px] font-semibold text-sky-300 flex items-center gap-1">
              <Snowflake className="w-3 h-3 text-sky-200 shrink-0" />
              <span>Frost 50% OFF</span>
            </div>
            <div className="text-xs font-medium text-white truncate">WhatsApp Business</div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleShare}
              type="button"
              className="p-2 rounded-lg bg-[#08294c] border border-sky-200/20 text-sky-100 cursor-pointer"
              title="Share Bundle"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <a
              href={redirectInfo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs flex items-center gap-1.5"
            >
              <PhoneCall className="w-3.5 h-3.5 text-slate-950 shrink-0" />
              <span>WhatsApp (50% OFF)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
