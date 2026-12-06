import React from 'react';
import { Send, Shield, Sparkles } from 'lucide-react';
import { AnimatedLogo } from './AnimatedLogo.tsx';

interface LoginFooterProps {
  websiteName?: string;
  websiteLogo?: string;
  onOpenCategory: (category: string) => void;
  onOpenAboutUs?: () => void;
  onOpenBlog: () => void;
  onOpenApi: () => void;
  onOpenChildPanels: () => void;
  onOpenAffiliates: () => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
  onOpenSupport: () => void;
  onOpenContact: () => void;
  onScrollToFaq: () => void;
}

export const LoginFooter: React.FC<LoginFooterProps> = ({
  websiteName = 'securesmm.in',
  websiteLogo,
  onOpenCategory,
  onOpenAboutUs,
  onOpenBlog,
  onOpenApi,
  onOpenChildPanels,
  onOpenAffiliates,
  onOpenTerms,
  onOpenPrivacy,
  onOpenSupport,
  onOpenContact,
  onScrollToFaq,
}) => {
  return (
    <footer className="w-full bg-[#0A0A0A] text-zinc-400 py-12 sm:py-16 px-4 sm:px-6 md:px-8 border-t border-zinc-800 relative z-10 box-border">
      <div className="w-full max-w-6xl mx-auto box-border">
        {/* Main 4-Column Grid on Desktop, stacked on Mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 pb-12 border-b border-zinc-800">
          
          {/* ========================================================================= */}
          {/* LEFT SECTION: Brand Logo & Description */}
          {/* ========================================================================= */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4">
            <div className="flex items-center space-x-2.5">
              {websiteLogo ? (
                <img
                  src={websiteLogo}
                  alt={websiteName || 'securesmm.in'}
                  className="h-8 max-w-[150px] object-contain"
                  decoding="async"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <AnimatedLogo size="md" showText={true} theme="dark" />
              )}
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-sm">
              securesmm.in is your trusted automated SMM reseller panel for Instagram, YouTube, Telegram, and Facebook — built for creators, brands, and agencies with 24/7 support.
            </p>

            <div className="pt-1 flex items-center space-x-3">
              <a
                href="https://t.me/securesmmtursted"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3.5 rounded-xl bg-[#141414] hover:bg-zinc-900 hover:text-sky-400 border border-zinc-800 hover:border-sky-500/30 shadow-xs flex items-center space-x-1.5 text-zinc-200 transition-all text-xs font-semibold"
                title="Telegram Support"
              >
                <Send className="w-3.5 h-3.5 text-sky-400" />
                <span>Telegram</span>
              </a>

              <button
                type="button"
                onClick={onOpenContact}
                className="min-h-[40px] px-3.5 rounded-xl bg-[#141414] hover:bg-zinc-900 hover:text-red-400 border border-zinc-800 hover:border-red-500/30 shadow-xs flex items-center text-zinc-200 transition-all text-xs font-semibold cursor-pointer"
              >
                24/7 Support
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* SERVICES COLUMN */}
          {/* ========================================================================= */}
          <div className="sm:col-span-1 md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold text-red-500 uppercase tracking-wider font-mono">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="/services"
                  onClick={(e) => { e.preventDefault(); onOpenCategory('Instagram'); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Instagram Services
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => { e.preventDefault(); onOpenCategory('YouTube'); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  YouTube Services
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => { e.preventDefault(); onOpenCategory('Facebook'); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Facebook Services
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => { e.preventDefault(); onOpenCategory('Telegram'); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Telegram Services
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => { e.preventDefault(); onOpenCategory('All'); }}
                  className="text-red-400 hover:text-red-300 font-bold transition-colors cursor-pointer text-left py-0.5 inline-flex items-center space-x-1"
                >
                  <span>All SMM Services</span>
                  <span>&rarr;</span>
                </a>
              </li>
            </ul>
          </div>

          {/* ========================================================================= */}
          {/* COMPANY COLUMN */}
          {/* ========================================================================= */}
          <div className="sm:col-span-1 md:col-span-2 space-y-3.5">
            <h4 className="text-xs font-bold text-red-500 uppercase tracking-wider font-mono">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="/about"
                  onClick={(e) => { e.preventDefault(); onOpenAboutUs(); }}
                  className="text-zinc-300 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 font-bold flex items-center space-x-1"
                >
                  <span>About Us</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-red-950/60 border border-red-500/30 text-red-400 font-semibold">Info</span>
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => { e.preventDefault(); onOpenBlog(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Blog & News
                </a>
              </li>
              <li>
                <a
                  href="/api-docs"
                  onClick={(e) => { e.preventDefault(); onOpenApi(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  API Documentation
                </a>
              </li>
              <li>
                <a
                  href="/child-panels"
                  onClick={(e) => { e.preventDefault(); onOpenChildPanels(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Child Panels
                </a>
              </li>
              <li>
                <a
                  href="/affiliates"
                  onClick={(e) => { e.preventDefault(); onOpenAffiliates(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Affiliates Program
                </a>
              </li>
            </ul>
          </div>

          {/* ========================================================================= */}
          {/* SUPPORT COLUMN */}
          {/* ========================================================================= */}
          <div className="sm:col-span-2 md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold text-red-500 uppercase tracking-wider font-mono">
              Support
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="/faq"
                  onClick={(e) => { e.preventDefault(); onScrollToFaq(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  FAQ & Knowledge Base
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => { e.preventDefault(); onOpenSupport(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Tickets & Support
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => { e.preventDefault(); onOpenTerms(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a
                  href="/privacy"
                  onClick={(e) => { e.preventDefault(); onOpenPrivacy(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => { e.preventDefault(); onOpenContact(); }}
                  className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer text-left py-0.5 inline-block"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* BOTTOM COPYRIGHT BAR */}
        {/* ========================================================================= */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© 2026 securesmm.in. All rights reserved.</p>
          <div className="flex items-center space-x-4 flex-wrap justify-center gap-y-2">
            <a
              href="/about"
              onClick={(e) => { e.preventDefault(); onOpenAboutUs(); }}
              className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer font-medium"
            >
              About Us
            </a>
            <span>&middot;</span>
            <a
              href="/terms"
              onClick={(e) => { e.preventDefault(); onOpenTerms(); }}
              className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              Terms of Service
            </a>
            <span>&middot;</span>
            <a
              href="/privacy"
              onClick={(e) => { e.preventDefault(); onOpenPrivacy(); }}
              className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
            <span>&middot;</span>
            <a
              href="/api-docs"
              onClick={(e) => { e.preventDefault(); onOpenApi(); }}
              className="text-zinc-400 hover:text-red-400 transition-colors cursor-pointer"
            >
              API Docs
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
