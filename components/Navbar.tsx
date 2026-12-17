'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Factory, Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import LiveClock from './LiveClock';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from './LanguageProvider';
import { springSnappy } from '@/lib/motion';

const COPY = {
  en: {
    subtitle: 'Dairy Manufacturing · Production & QC',
    mobility: 'Open to: Regional AU farm/dairy ops (WHV 462, no sponsorship) · NZ agribusiness/dairy (Master\'s pathway) · ID',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About' },
      { href: '/experience', label: 'Experience' },
      { href: '/skills', label: 'Skills' },
      { href: '/impact', label: 'Impact' },
      { href: '/achievements', label: 'Achievements' },
      { href: '/contact', label: 'Contact' },
    ],
    cta: 'Get in Touch',
    unit: 'Tasikmalaya Unit',
  },
  id: {
    subtitle: 'Manufaktur Susu · Produksi & Kendali Mutu',
    mobility: 'Terbuka untuk: Operasional farm/susu AU regional (WHV 462, tanpa sponsor) · Agribisnis/susu NZ (jalur Master) · ID',
    links: [
      { href: '/', label: 'Beranda' },
      { href: '/about', label: 'Tentang' },
      { href: '/experience', label: 'Pengalaman' },
      { href: '/skills', label: 'Keahlian' },
      { href: '/impact', label: 'Dampak' },
      { href: '/achievements', label: 'Pencapaian' },
      { href: '/contact', label: 'Kontak' },
    ],
    cta: 'Hubungi Saya',
    unit: 'Unit Tasikmalaya',
  },
};

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const t = COPY[lang];

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#111827]/10 transition-colors">
      {/* Target mobility strip */}
      <div className="bg-emerald-50/90 border-b border-emerald-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center sm:justify-end gap-2 h-8 text-[10px] sm:text-[11px] font-mono font-semibold tracking-wide text-[#164E3A]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse shrink-0" />
            <span className="truncate">{t.mobility}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-6 h-20">

          {/* Zone 1: wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 sm:gap-3.5 group min-w-0 text-left"
          >
            <div className="w-10 h-10 rounded-xl bg-[#164E3A] flex items-center justify-center text-white shadow-sm transition-transform group-hover:scale-105 shrink-0">
              <Factory className="w-5 h-5 text-emerald-200" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="truncate text-base font-bold tracking-tight text-[#111827] group-hover:text-[#164E3A] transition-colors leading-tight">
                Muhammad Hafizh Maulidan
              </span>
              <span className="truncate text-xs text-[#6B7280] font-medium tracking-normal">
                {t.subtitle}
              </span>
            </div>
          </Link>

          {/* Zone 2: navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#4B5563]">
            {t.links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative transition-colors whitespace-nowrap shrink-0 pb-1 ${
                    active
                      ? 'text-[#164E3A] font-semibold'
                      : 'text-[#4B5563] hover:text-[#111827]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 -bottom-[1px] h-0.5 rounded-full bg-[#164E3A]"
                      transition={reduceMotion ? { duration: 0 } : springSnappy}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: language toggle, live clock & CTA */}
          <div className="hidden sm:flex items-center gap-2.5 xl:gap-4 shrink-0">
            <LanguageSwitcher />

            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200/60 text-xs font-medium text-[#164E3A]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <LiveClock showSeconds={true} />
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 px-3 xl:px-4 py-2 text-xs font-semibold text-white bg-[#164E3A] rounded-lg hover:bg-[#11382A] transition-all shadow-sm whitespace-nowrap"
            >
              {t.cta}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher className="sm:hidden" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0, transition: { duration: 0.1 } } : { opacity: 0, y: -8 }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden bg-[#FAF8F5] border-b border-gray-200 px-4 pt-2 pb-6 space-y-3 overflow-hidden"
          >
            <div className="flex items-center justify-between pb-3 border-b border-gray-200">
              <div className="flex items-center gap-2 text-xs text-[#164E3A] font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <LiveClock showSeconds={true} />
              </div>
              <span className="text-xs text-gray-500 font-medium">{t.unit}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500">
                {lang === 'en' ? 'Language' : 'Bahasa'}
              </span>
              <LanguageSwitcher />
            </div>

            <div className="flex flex-col space-y-1">
              {t.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.href)
                      ? 'bg-emerald-100/70 text-[#164E3A] font-semibold'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#164E3A] rounded-lg shadow-sm"
              >
                {t.cta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
