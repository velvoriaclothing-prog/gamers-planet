import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  PhoneCall,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
  Flame,
  Lock,
  Star,
  HelpCircle,
  Gamepad2,
  Laptop,
  Monitor,
  Home,
  Snowflake
} from 'lucide-react';
import { SiteSettings } from '../types/index.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';
import { useLanguage } from '../context/LanguageContext.js';
import { LanguageToggle } from './LanguageToggle.js';

interface NavbarProps {
  settings: SiteSettings;
  isAdmin: boolean;
  onOpenAdminModal: () => void;
  onOpenDashboard: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  settings,
  isAdmin,
  onOpenAdminModal,
  onOpenDashboard,
  onLogout
}) => {
  const { t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const clickTimerRef = useRef<NodeJS.Timeout | null>(null);
  const navigate = useNavigate();

  // Logo 5-click easter egg detector for Admin Panel
  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const nextCount = clickCount + 1;
    setClickCount(nextCount);

    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current);
    }

    if (nextCount >= 5) {
      setClickCount(0);
      if (isAdmin) {
        onOpenDashboard();
      } else {
        onOpenAdminModal();
      }
    } else {
      clickTimerRef.current = setTimeout(() => {
        setClickCount(0);
        navigate('/');
      }, 350);
    }
  };

  useEffect(() => {
    return () => {
      if (clickTimerRef.current) clearTimeout(clickTimerRef.current);
    };
  }, []);

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `px-2.5 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer border ${
      isActive
        ? 'bg-sky-400/20 border-sky-300/40 text-white shadow-sm'
        : 'bg-transparent border-transparent text-sky-100/75 hover:text-white hover:bg-sky-300/10'
    }`;

  const redirectInfo = getChannelRedirectInfo(settings, { actionType: 'dm' });

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sky-200/15 bg-[#062242]/82 backdrop-blur-xl shadow-[0_8px_30px_rgba(3,20,40,0.45)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={handleLogoClick}
          type="button"
          title="Gamers Planet"
          className="group flex items-center gap-2.5 text-left focus:outline-none select-none cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded-full bg-sky-400/20 border border-sky-300/50 flex items-center justify-center overflow-hidden shrink-0 group-hover:border-sky-200 transition-colors shadow-[0_0_14px_rgba(56,189,248,0.28)]">
            {settings.logoImageUrl ? (
              <img
                src={settings.logoImageUrl}
                alt={settings.logoText || 'Gamers Planet'}
                className="w-full h-full object-contain p-1"
              />
            ) : (
              <Gamepad2 className="w-4 h-4 text-sky-300" />
            )}
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-[15px] sm:text-base font-bold text-white tracking-tight whitespace-nowrap">
              Gamers Planet
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.14em] uppercase text-sky-300 mt-0.5 whitespace-nowrap">
              <Snowflake className="w-2.5 h-2.5 text-sky-200 shrink-0" />
              <span>50% OFF · FROST VAULT</span>
            </span>
          </div>
        </button>

        {/* Zone 2: Clean Right-Aligned Nav + Primary Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <nav className="hidden lg:flex items-center gap-0.5">
            <NavLink to="/" end className={navItemClass}>
              Home
            </NavLink>
            <NavLink to="/bundles" className={navItemClass}>
              {t('nav.bundles', 'Bundles')}
            </NavLink>
            <NavLink to="/pc-games" className={navItemClass}>
              PC Games
            </NavLink>
            <NavLink to="/ps-games" className={navItemClass}>
              PS Games
            </NavLink>
            <NavLink to="/mac-games" className={navItemClass}>
              Mac Games
            </NavLink>
            <NavLink to="/channels" className={navItemClass}>
              VIP
            </NavLink>
            <NavLink to="/reviews" className={navItemClass}>
              {t('nav.reviews', 'Reviews')}
            </NavLink>
            <NavLink to="/faq" className={navItemClass}>
              {t('nav.faq', 'FAQ')}
            </NavLink>
          </nav>

          <div className="hidden md:block">
            <LanguageToggle variant="navbar" />
          </div>

          {isAdmin ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={onOpenDashboard}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full bg-[#0a2d54] text-white border border-sky-300/25 hover:border-sky-200/50 transition-colors cursor-pointer whitespace-nowrap"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-sky-300" />
                <span className="hidden sm:inline">Admin</span>
              </button>
              <button
                onClick={onLogout}
                title="Log out"
                className="p-1.5 rounded-full text-sky-200/70 hover:text-amber-300 hover:bg-sky-400/15 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <a
              href={redirectInfo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0a2c52]/90 hover:bg-[#0e3968] border border-sky-200/25 hover:border-emerald-400/55 text-xs font-medium text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              title="Chat on WhatsApp Business"
            >
              <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>WhatsApp</span>
            </a>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden p-2 rounded-lg bg-[#092b4f]/90 border border-sky-200/20 text-sky-100 hover:text-white transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-sky-200/15 bg-[#06213f]/96 backdrop-blur-xl px-4 py-4 space-y-3">
          <LanguageToggle variant="drawer" />

          <div className="grid grid-cols-2 gap-2">
            <NavLink
              to="/"
              end
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Home className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Home</span>
            </NavLink>

            <NavLink
              to="/bundles"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Flame className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Bundles</span>
            </NavLink>

            <NavLink
              to="/pc-games"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Monitor className="w-4 h-4 text-sky-300 shrink-0" />
              <span>PC Games</span>
            </NavLink>

            <NavLink
              to="/ps-games"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Gamepad2 className="w-4 h-4 text-sky-300 shrink-0" />
              <span>PS Games</span>
            </NavLink>

            <NavLink
              to="/mac-games"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Laptop className="w-4 h-4 text-sky-300 shrink-0" />
              <span>Mac Games</span>
            </NavLink>

            <NavLink
              to="/channels"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Lock className="w-4 h-4 text-amber-300 shrink-0" />
              <span>VIP Channel</span>
            </NavLink>

            <NavLink
              to="/reviews"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <Star className="w-4 h-4 text-amber-300 shrink-0" />
              <span>Reviews</span>
            </NavLink>

            <NavLink
              to="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 p-3 rounded-xl border text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-400/20 border-sky-300/45 text-white'
                    : 'bg-[#092a4e]/85 border-sky-200/15 text-sky-100'
                }`
              }
            >
              <HelpCircle className="w-4 h-4 text-sky-300 shrink-0" />
              <span>FAQ Guide</span>
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
