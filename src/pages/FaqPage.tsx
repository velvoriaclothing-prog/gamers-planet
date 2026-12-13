import React from 'react';
import { HelpCircle, Instagram, Send, PhoneCall, Globe, ArrowRight } from 'lucide-react';
import { SiteSettings } from '../types/index.js';
import { FaqSection } from '../components/FaqSection.js';
import { FeaturesSection } from '../components/FeaturesSection.js';
import { getChannelRedirectInfo } from '../utils/channelRedirect.js';
import { useLanguage } from '../context/LanguageContext.js';

interface FaqPageProps {
  settings: SiteSettings;
}

export const FaqPage: React.FC<FaqPageProps> = ({ settings }) => {
  const { t } = useLanguage();
  const redirectInfo = getChannelRedirectInfo(settings, { actionType: 'support' });

  return (
    <div className="relative z-10 space-y-12 pb-16">
      {/* 1. Header */}
      <section className="relative pt-8 pb-4 text-center max-w-4xl mx-auto px-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/15 border border-sky-300/35 text-sky-200 text-xs font-bold uppercase tracking-wider mb-3">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>HELP CENTER &amp; ACTIVATION GUIDE</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white font-gaming tracking-tight mb-3">
          {t('faq.title', 'FREQUENTLY ASKED QUESTIONS')}
        </h1>
        <p className="text-sky-100/80 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-6">
          {t('faq.subtitle', 'Everything you need to know about purchasing, payment via UPI/GPay/PhonePe, 5-minute activation, and lifetime support.')}
        </p>

        {/* 3 Step Quick Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left">
          <div className="glass-panel p-4 rounded-2xl border border-sky-200/25">
            <div className="w-8 h-8 rounded-lg bg-sky-400/20 text-sky-300 flex items-center justify-center font-black font-gaming mb-2">
              1
            </div>
            <h4 className="text-xs font-bold text-white font-gaming mb-1">
              {t('faq.step1_title', '1. Pick Bundle & DM Us')}
            </h4>
            <p className="text-[11px] text-sky-100/75">
              {t('faq.step1_desc', 'Choose your desired pack and send us a direct message on WhatsApp Business.')}
            </p>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-sky-200/25">
            <div className="w-8 h-8 rounded-lg bg-sky-400/20 text-sky-300 flex items-center justify-center font-black font-gaming mb-2">
              2
            </div>
            <h4 className="text-xs font-bold text-white font-gaming mb-1">
              {t('faq.step2_title', '2. Instant Link Delivery')}
            </h4>
            <p className="text-[11px] text-sky-100/75">
              {t('faq.step2_desc', 'Receive direct high-speed download links and activation tools in 2 to 5 minutes.')}
            </p>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-sky-200/25">
            <div className="w-8 h-8 rounded-lg bg-emerald-400/20 text-emerald-300 flex items-center justify-center font-black font-gaming mb-2">
              3
            </div>
            <h4 className="text-xs font-bold text-white font-gaming mb-1">
              {t('faq.step3_title', '3. Install & Play Forever')}
            </h4>
            <p className="text-[11px] text-sky-100/75">
              {t('faq.step3_desc', 'Follow our 1-click simple setup video and enjoy lifetime offline & online gaming.')}
            </p>
          </div>
        </div>
      </section>

      {/* 2. FAQ Accordion Section */}
      <FaqSection settings={settings} />

      {/* 3. Features & Guarantees */}
      <FeaturesSection settings={settings} />

      {/* 4. Need more help? Direct Chat with RDR2 Backdrop */}
      <section className="max-w-4xl mx-auto px-4">
        <div className="relative overflow-hidden glass-panel p-6 sm:p-8 rounded-3xl border border-sky-200/25 text-center">
          <div className="absolute inset-0 opacity-25 pointer-events-none">
            <img
              src="https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg"
              alt=""
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#072241]/95 via-[#072241]/80 to-[#072241]/95" />
          </div>

          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl font-black text-white font-gaming mb-2">
              Still Have Questions?
            </h3>
            <p className="text-xs sm:text-sm text-sky-100/85 max-w-xl mx-auto mb-5">
              Our team is active 7 days a week on {redirectInfo.platformName} to help you choose the right bundle or answer any technical question.
            </p>
            <a
              href={redirectInfo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-sky-400 to-cyan-300 hover:from-sky-300 hover:to-cyan-200 text-slate-950 font-extrabold text-xs sm:text-sm uppercase font-gaming inline-flex items-center gap-2 shadow-lg cursor-pointer active:scale-95 transition-all text-center"
              title={redirectInfo.actionLabel}
            >
              {redirectInfo.isWhatsApp && <PhoneCall className="w-4 h-4 text-slate-950 shrink-0" />}
              {redirectInfo.isTelegram && <Send className="w-4 h-4 text-slate-950 shrink-0" />}
              {redirectInfo.isInstagram && <Instagram className="w-4 h-4 text-slate-950 shrink-0" />}
              {redirectInfo.isCustom && <Globe className="w-4 h-4 text-slate-950 shrink-0" />}
              <span>Chat With Us on {redirectInfo.platformName}</span>
              <ArrowRight className="w-4 h-4 text-slate-950 shrink-0" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
