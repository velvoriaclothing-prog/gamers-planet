/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Routes, Route, Navigate, useSearchParams } from 'react-router-dom';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import { Bundle, ReviewScreenshot, SiteSettings, Channel } from './types/index.js';
import { api, getAuthToken, clearAuthToken } from './utils/api.js';

import { ScrollToTop } from './components/ScrollToTop.js';
import { Navbar } from './components/Navbar.js';
import { Footer } from './components/Footer.js';
import { MobileQuickBar } from './components/MobileQuickBar.js';
import { AdminLoginModal } from './components/AdminLoginModal.js';
import { AdminDashboard } from './components/admin/AdminDashboard.js';
import { BundleModal } from './components/BundleModal.js';

// Live Edit & Real-Time Sync
import { LiveEditProvider, useLiveEdit } from './components/live-edit/LiveEditContext.js';
import { LiveEditToolbar } from './components/live-edit/LiveEditToolbar.js';
import { BundleQuickEditModal } from './components/live-edit/BundleQuickEditModal.js';
import { useRealtimeSync } from './hooks/useRealtimeSync.js';
import { LanguageProvider } from './context/LanguageContext.js';
import { LanguageSelectionModal } from './components/LanguageSelectionModal.js';
import { ThemeProvider } from './context/ThemeContext.js';
import { LiveWallpaper } from './components/LiveWallpaper.js';

import { HomePage } from './pages/HomePage.js';
import { BundlesPage } from './pages/BundlesPage.js';
import { PcGamesPage } from './pages/PcGamesPage.js';
import { PsGamesPage } from './pages/PsGamesPage.js';
import { MacGamesPage } from './pages/MacGamesPage.js';
import { SingleBundlePage } from './pages/SingleBundlePage.js';
import { ChannelsPage } from './pages/ChannelsPage.js';
import { ReviewsPage } from './pages/ReviewsPage.js';
import { FaqPage } from './pages/FaqPage.js';

interface StorefrontProps {
  bundles: Bundle[];
  reviews: ReviewScreenshot[];
  isAdmin: boolean;
  onOpenAdminLogin: () => void;
  onOpenAdminDashboard: () => void;
  onLogout: () => void;
  selectedBundle: Bundle | null;
  onSelectBundle: (bundle: Bundle | null) => void;
  showAdminLogin: boolean;
  onCloseAdminLogin: () => void;
  onLoginSuccess: () => Promise<void>;
}

const Storefront: React.FC<StorefrontProps> = ({
  bundles,
  reviews,
  isAdmin,
  onOpenAdminLogin,
  onOpenAdminDashboard,
  onLogout,
  selectedBundle,
  onSelectBundle,
  showAdminLogin,
  onCloseAdminLogin,
  onLoginSuccess,
}) => {
  const { getEffectiveSettings, getEffectiveBundles } = useLiveEdit();
  const effectiveSettings = getEffectiveSettings();
  const effectiveBundles = getEffectiveBundles(bundles);
  const [searchParams] = useSearchParams();
  const handledDeepLinkRef = useRef<string | null>(null);

  // Support ?bundle=<id> or ?b=<id> deep linking with one-time modal auto-open
  useEffect(() => {
    const bundleQuery = searchParams.get('bundle') || searchParams.get('b');
    if (!bundleQuery) {
      handledDeepLinkRef.current = null;
      return;
    }
    const cleanParam = bundleQuery.toLowerCase().trim();
    if (handledDeepLinkRef.current === cleanParam) return;

    if (effectiveBundles.length > 0) {
      const match = effectiveBundles.find(
        (b) =>
          b.id.toLowerCase() === cleanParam ||
          b.id.toLowerCase().replace(/^bundle-/, '') === cleanParam.replace(/^bundle-/, '')
      );
      if (match) {
        handledDeepLinkRef.current = cleanParam;
        onSelectBundle(match);
      }
    }
  }, [searchParams, effectiveBundles, onSelectBundle]);

  return (
    <div className="min-h-screen bg-[#041a33] text-sky-50 flex flex-col selection:bg-sky-400 selection:text-slate-950 pb-16 lg:pb-0 relative">
      {/* Dynamic Summer-Blue Snowy Game-Card Live Wallpaper */}
      <LiveWallpaper />

      {/* Auto scroll to top on page navigation */}
      <ScrollToTop />

      {/* Admin Live In-Place Edit Floating Bar */}
      <LiveEditToolbar
        onOpenDashboard={onOpenAdminDashboard}
        onLogout={onLogout}
      />

      {/* Quick modal for editing bundle prices & names live on page */}
      <BundleQuickEditModal />


      {/* Language Selection Modal at Start of Website / on Request */}
      <LanguageSelectionModal />

      {/* Global Navbar with 5-click easter egg on logo */}
      <Navbar
        settings={effectiveSettings}
        isAdmin={isAdmin}
        onOpenAdminModal={onOpenAdminLogin}
        onOpenDashboard={onOpenAdminDashboard}
        onLogout={onLogout}
      />

      {/* Multi-Page Routes */}
      <main className="flex-1">
        <Routes>
          {/* 1. Home Page displaying all 4 storefront sections */}
          <Route
            path="/"
            element={
              <HomePage
                bundles={effectiveBundles}
                reviews={reviews}
                settings={effectiveSettings}
                onSelectBundle={onSelectBundle}
              />
            }
          />
          <Route
            path="/home"
            element={
              <HomePage
                bundles={effectiveBundles}
                reviews={reviews}
                settings={effectiveSettings}
                onSelectBundle={onSelectBundle}
              />
            }
          />

          {/* 2. Bundles Vault Page */}
          <Route
            path="/bundles"
            element={
              <BundlesPage
                bundles={effectiveBundles}
                settings={effectiveSettings}
                isAdmin={isAdmin}
                onSelectBundle={onSelectBundle}
                onOpenAdmin={() => {
                  if (isAdmin) onOpenAdminDashboard();
                  else onOpenAdminLogin();
                }}
              />
            }
          />

          {/* Legacy /game-fixes URLs redirect cleanly to Bundles */}
          <Route path="/game-fixes" element={<Navigate to="/bundles" replace />} />

          {/* 3. PS4 & PS5 Games Catalogue Page */}
          <Route
            path="/ps-games"
            element={<PsGamesPage settings={effectiveSettings} />}
          />

          {/* 4. Mac Games Catalogue Page */}
          <Route
            path="/mac-games"
            element={<MacGamesPage settings={effectiveSettings} />}
          />

          {/* 3. Dedicated Shareable Single Bundle Page with Video Walkthrough */}
          <Route
            path="/bundle/:bundleId"
            element={
              <SingleBundlePage
                bundles={effectiveBundles}
                settings={effectiveSettings}
                isAdmin={isAdmin}
                onOpenAdmin={() => {
                  if (isAdmin) onOpenAdminDashboard();
                  else onOpenAdminLogin();
                }}
              />
            }
          />

          {/* 5. Single PC Games Catalogue Page */}
          <Route
            path="/pc-games"
            element={<PcGamesPage settings={effectiveSettings} />}
          />
          <Route path="/single-games" element={<Navigate to="/pc-games" replace />} />
          <Route path="/catalog" element={<Navigate to="/pc-games" replace />} />

          {/* 5. VIP Channels & Sites Page */}
          <Route
            path="/channels"
            element={
              <ChannelsPage
                settings={effectiveSettings}
                isAdmin={isAdmin}
                onOpenAdmin={() => {
                  if (isAdmin) onOpenAdminDashboard();
                  else onOpenAdminLogin();
                }}
              />
            }
          />

          {/* 6. Customer Proof & Reviews Page */}
          <Route
            path="/reviews"
            element={
              <ReviewsPage
                reviews={reviews}
                settings={effectiveSettings}
                isAdmin={isAdmin}
                onOpenAdmin={() => {
                  if (isAdmin) onOpenAdminDashboard();
                  else onOpenAdminLogin();
                }}
              />
            }
          />

          {/* 7. FAQ & Setup Guide Page */}
          <Route
            path="/faq"
            element={<FaqPage settings={effectiveSettings} />}
          />

          {/* Fallback to Home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Global Footer */}
      <Footer settings={effectiveSettings} />

      {/* Mobile Bottom Navigation Bar with Active Route Highlighting */}
      <MobileQuickBar settings={effectiveSettings} />



      {/* Bundle Details & Video Preview Modal */}
      {selectedBundle && (
        <BundleModal
          bundle={selectedBundle}
          settings={effectiveSettings}
          onClose={() => onSelectBundle(null)}
        />
      )}

      {/* Hidden Admin Login Modal */}
      <AdminLoginModal
        isOpen={showAdminLogin}
        onClose={onCloseAdminLogin}
        onLoginSuccess={onLoginSuccess}
      />
    </div>
  );
};

export default function App() {
  const [settings, setSettings] = useState<SiteSettings>({
    siteTitle: 'Gamers Planet - Christmas Mega Sale • Flat 50% OFF',
    logoText: 'GAMERS PLANET',
    heroHeading: 'CHRISTMAS MEGA SALE — FLAT 50% OFF',
    heroSubtitle: 'Celebrate the holiday season with India’s top PC gaming vaults at Flat 50% OFF. Verified instant digital delivery with lifetime access. Message us on WhatsApp Business to claim.',
    heroCtaText: 'Browse Bundles (50% OFF)',
    heroSecondaryText: 'Instant digital delivery • 100% verified setup',
    instagramUrl: 'https://wa.me/message/JM3YAJDN36QQC1',
    primaryChannelType: 'whatsapp',
    channelHandle: 'WhatsApp Business',
    accentColor: '#dc2626',
    footerText: '© 2026 Gamers Planet. Holiday Edition • Direct verified delivery guaranteed.',
    supportNote: 'Message us on WhatsApp Business to claim your 50% Christmas offer.',
    announcementText: 'CHRISTMAS MEGA SALE: FLAT 50% OFF ON ALL PC GAME BUNDLES · MESSAGE ON WHATSAPP BUSINESS'
  });

  const [bundles, setBundles] = useState<Bundle[]>([]);
  const [adminBundles, setAdminBundles] = useState<Bundle[]>([]);
  const [reviews, setReviews] = useState<ReviewScreenshot[]>([]);
  const [adminReviews, setAdminReviews] = useState<ReviewScreenshot[]>([]);
  const [adminChannels, setAdminChannels] = useState<Channel[]>([]);

  const [selectedBundle, setSelectedBundle] = useState<Bundle | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [showAdminLogin, setShowAdminLogin] = useState<boolean>(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState<boolean>(false);

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load public data
  const loadData = useCallback(async () => {
    try {
      setError(null);
      const [fetchedSettings, fetchedBundles, fetchedReviews] = await Promise.all([
        api.getSettings(),
        api.getBundles(),
        api.getReviews(),
      ]);

      setSettings(fetchedSettings);
      setBundles(fetchedBundles);
      setReviews(fetchedReviews);

      // Sync document title
      if (fetchedSettings.siteTitle) {
        document.title = fetchedSettings.siteTitle;
      }
    } catch (err: any) {
      console.error('Error fetching public store data:', err);
      setError(err.message || 'Unable to connect to the store backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  // Check admin session and fetch admin-specific datasets
  const checkAdminAuth = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setIsAdmin(false);
      return;
    }

    try {
      const status = await api.checkAuthStatus();
      if (status.authenticated) {
        setIsAdmin(true);
        const [aBundles, aReviews, aChannels, aSettings] = await Promise.all([
          api.getAdminBundles(),
          api.getAdminReviews(),
          api.getAdminChannels(),
          api.getAdminSettings(),
        ]);
        setAdminBundles(aBundles);
        setAdminReviews(aReviews);
        setAdminChannels(aChannels);
        setSettings(aSettings);
      } else {
        clearAuthToken();
        setIsAdmin(false);
      }
    } catch {
      clearAuthToken();
      setIsAdmin(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    checkAdminAuth();
  }, [loadData, checkAdminAuth]);

  // Real-time synchronization: poll server version and trigger auto-update
  useRealtimeSync({
    currentVersion: settings.version || 1,
    onSync: loadData,
    intervalMs: 4000
  });

  // Handle successful login
  const handleLoginSuccess = async () => {
    setShowAdminLogin(false);
    await checkAdminAuth();
    setShowAdminDashboard(true);
  };

  // Handle logout
  const handleLogout = async () => {
    await api.logout();
    setIsAdmin(false);
    setShowAdminDashboard(false);
    loadData();
  };

  // Refresh admin data and public data
  const handleRefreshAll = async () => {
    await Promise.all([loadData(), checkAdminAuth()]);
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-[#051d38] flex flex-col items-center justify-center text-sky-100">
        <Loader2 className="w-10 h-10 animate-spin text-sky-400 mb-4" />
        <p className="text-sm font-semibold tracking-wider font-gaming uppercase text-sky-300">
          Loading Gamers Planet Vault...
        </p>
      </div>
    );
  }

  // Fatal Error state
  if (error && bundles.length === 0) {
    return (
      <div className="min-h-screen bg-[#051d38] flex flex-col items-center justify-center p-4 text-center">
        <div className="glass-panel p-8 rounded-3xl max-w-md w-full border border-sky-300/30">
          <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white font-gaming mb-2">Vault Connection Notice</h2>
          <p className="text-xs text-sky-100/80 mb-6">{error}</p>
          <button
            onClick={loadData}
            className="px-6 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-xs flex items-center gap-2 mx-auto cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Retry Connection</span>
          </button>
        </div>
      </div>
    );
  }

  // Admin Dashboard Mode
  if (isAdmin && showAdminDashboard) {
    return (
      <AdminDashboard
        bundles={adminBundles.length > 0 ? adminBundles : bundles}
        reviews={adminReviews.length > 0 ? adminReviews : reviews}
        channels={adminChannels}
        settings={settings}
        onRefreshAll={handleRefreshAll}
        onClose={() => setShowAdminDashboard(false)}
        onLogout={handleLogout}
      />
    );
  }

  // Multi-Page Public Storefront with Theme, Language, and Live In-Place Edit Providers
  return (
    <ThemeProvider>
      <LanguageProvider>
        <LiveEditProvider
          settings={settings}
          bundles={bundles}
          isAdmin={isAdmin}
          onRefreshAll={handleRefreshAll}
          onSettingsUpdate={(newSettings) => setSettings(newSettings)}
          onBundlesUpdate={(newBundles) => setBundles(newBundles)}
        >
          <Storefront
            bundles={bundles}
            reviews={reviews}
            isAdmin={isAdmin}
            onOpenAdminLogin={() => setShowAdminLogin(true)}
            onOpenAdminDashboard={() => setShowAdminDashboard(true)}
            onLogout={handleLogout}
            selectedBundle={selectedBundle}
            onSelectBundle={setSelectedBundle}
            showAdminLogin={showAdminLogin}
            onCloseAdminLogin={() => setShowAdminLogin(false)}
            onLoginSuccess={handleLoginSuccess}
          />
        </LiveEditProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
