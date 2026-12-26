'use client';

import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Factory, ChevronRight, Globe, MapPin } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import FloorTelemetryWidget from '@/components/FloorTelemetryWidget';
import EndorsementSection from '@/components/EndorsementSection';
import CountUp from '@/components/CountUp';
import { PORTFOLIO_DATA, PORTFOLIO_STATS } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from '@/components/LanguageProvider';
import { useRegion } from '@/components/RegionProvider';
import {
  getRegionGreeting,
  getHeroSubheading,
  getHeroCtaPrimary,
  getRegionBadgeText,
  getRegionLabel,
  type Region,
} from '@/lib/region';
import { fadeUp, stagger, viewportOnce } from '@/lib/motion';

const COPY = {
  en: {
    kicker: 'DAIRY MANUFACTURING · PRODUCTION & QUALITY',
    titleLead: 'Leading operations',
    titleAccent: 'with clarity.',
    subheading:
      "Hands-on dairy manufacturing and quality leader. Heading Rumah Susu Indonesia's processing unit while running floor operations, CIP chemical sanitation, raw milk reception testing, and predictive quality models at Mitrayasa Dairy Natural — from cheese vat processing to multi-city cold chain logistics.",
    ctaPrimary: 'Start a conversation',
    ctaSecondary: 'View achievements',
    kpis: [
      { value: '1.67K', label: 'PCS PRODUCED', sub: 'Mozzarella units (RSI Tasikmalaya)' },
      { value: '≈1.05M', label: 'L MILK PROCESSED', sub: 'RSI + Mitrayasa combined' },
      { value: '0.35%', label: 'REJECT RATE', sub: '183 L rejected of 52,378 L screened (RSI)' },
    ],
    principlesKicker: 'OPERATIONAL METHODOLOGY',
    principlesTitle: 'Managerial Principles',
    principlesDesc:
      'Managing people, process, and product on the factory floor with disciplined accountability.',
    milestonesKicker: 'PROVEN TRACK RECORD',
    milestonesTitle: 'Key Production Milestones',
    milestonesLink: 'Explore all case studies',
    preFooterTitle: 'Ready to lead, scale, or optimize your operations?',
    preFooterDesc:
      "Open to hands-on dairy processing, quality control, and farm operations in regional Australia (Subclass 462 WHV, no sponsorship required), and to agribusiness/dairy roles in New Zealand (Master's Agribusiness Management pathway).",
    preFooterPrimary: 'Get in Touch Directly',
    preFooterSecondary: 'View Full Experience',
  },
  id: {
    kicker: 'MANUFAKTUR SUSU · PRODUKSI & KENDALI MUTU',
    titleLead: 'Memimpin operasional',
    titleAccent: 'dengan terukur.',
    subheading:
      'Praktisi dan pemimpin operasional manufaktur susu serta kendali mutu. Memimpin unit pengolahan Rumah Susu Indonesia sekaligus menjalankan operasional lantai produksi, sanitasi kimia CIP, pengujian penerimaan susu segar, dan pemodelan prediksi mutu di Mitrayasa Dairy Natural — mulai dari pengolahan keju hingga logistik rantai dingin antar-kota.',
    ctaPrimary: 'Mulai percakapan',
    ctaSecondary: 'Lihat pencapaian',
    kpis: [
      { value: '1,67K', label: 'PCS DIPRODUKSI', sub: 'Unit mozzarella (RSI Tasikmalaya)' },
      { value: '≈1,05M', label: 'L SUSU DIPROSES', sub: 'Gabungan RSI + Mitrayasa' },
      { value: '0,35%', label: 'TINGKAT REJECT', sub: '183 L ditolak dari 52.378 L diperiksa (RSI)' },
    ],
    principlesKicker: 'METODOLOGI OPERASIONAL',
    principlesTitle: 'Prinsip Manajerial',
    principlesDesc:
      'Mengelola manusia, proses, dan produk di lantai pabrik dengan akuntabilitas yang disiplin.',
    milestonesKicker: 'REKAM JEJAK TERBUKTI',
    milestonesTitle: 'Tonggak Produksi Utama',
    milestonesLink: 'Jelajahi semua studi kasus',
    preFooterTitle: 'Siap memimpin, memperbesar skala, atau mengoptimalkan operasional Anda?',
    preFooterDesc:
      'Terbuka untuk peran pengolahan susu, kendali mutu, dan operasional peternakan di Australia regional (WHV Subclass 462, tanpa sponsor), serta peran agribisnis/susu di Selandia Baru (jalur Master Agribusiness Management).',
    preFooterPrimary: 'Hubungi Langsung',
    preFooterSecondary: 'Lihat Pengalaman Lengkap',
  },
};

export default function HomePage() {
  const { lang } = useLanguage();
  const { region, setRegion, isDetected } = useRegion();
  const reduceMotion = useReducedMotion();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const reveal = reduceMotion ? undefined : fadeUp;

  const greeting = getRegionGreeting(region, lang);
  const dynamicSubheading = getHeroSubheading(region, lang);
  const dynamicCta = getHeroCtaPrimary(region, lang);
  const badgeText = getRegionBadgeText(region, lang);

  const regionOptions: { value: Region; label: string }[] = [
    { value: 'AU', label: lang === 'en' ? 'Australia (WHV 462)' : 'Australia (WHV 462)' },
    { value: 'NZ', label: lang === 'en' ? 'New Zealand (Master’s)' : 'Selandia Baru (Master)' },
    { value: 'ID', label: lang === 'en' ? 'Indonesia' : 'Indonesia' },
    { value: 'INTL', label: lang === 'en' ? 'International' : 'Internasional' },
  ];

  return (
    <div className="space-y-24 py-8 sm:py-12">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Column: Typographic Impact */}
          <motion.div
            className="lg:col-span-7 space-y-6"
            variants={reduceMotion ? undefined : stagger(0.02, 0.08)}
            initial={reduceMotion ? false : 'hidden'}
            animate={reduceMotion ? undefined : 'show'}
          >

            {/* Personalized greeting */}
            <motion.div variants={reveal} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#164E3A]/10 border border-[#164E3A]/20 text-xs font-semibold text-[#164E3A]">
              <Globe className="w-3 h-3" />
              <span>{greeting}, Hafizh di sini.</span>
            </motion.div>

            {/* Region spotlight badge */}
            <motion.div variants={reveal} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
              <Factory className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </motion.div>

            {/* Region selector (manual override) */}
            <motion.div variants={reveal} className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[10px] font-mono text-gray-400">
                {isDetected ? lang === 'en' ? 'Detected automatically' : 'Terdeteksi otomatis' : lang === 'en' ? 'Manual pick' : 'Pilihan manual'}
              </span>
              {regionOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setRegion(opt.value)}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-medium transition-colors border ${
                    region === opt.value
                      ? 'bg-[#164E3A] text-white border-[#164E3A]'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-[#164E3A]/50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </motion.div>

            {/* Display Headline with custom accent */}
            <motion.h1 variants={reveal} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] leading-[1.08] text-balance">
              {t.titleLead}{' '}
              <span className="text-[#164E3A] relative inline-block">
                {t.titleAccent}
                <svg
                  className="absolute left-0 -bottom-1.5 w-full h-2.5 text-amber-500/80 fill-current"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                >
                  <path d="M0,7 C50,1 150,1 200,7 L200,9 C150,3 50,3 0,9 Z" />
                </svg>
              </span>
            </motion.h1>

            {/* Subheading (dynamic by region) */}
            <motion.p variants={reveal} className="text-lg text-[#4B5563] leading-relaxed max-w-2xl font-normal">
              {dynamicSubheading}
            </motion.p>

            {/* Primary Action Buttons */}
            <motion.div variants={reveal} className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#164E3A] rounded-xl hover:bg-[#11382A] transition-all shadow-sm hover:shadow-md"
              >
                {dynamicCta}
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/achievements"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-[#111827] bg-white border border-[#111827]/10 rounded-xl hover:bg-gray-50 transition-all shadow-sm"
              >
                {t.ctaSecondary}
                <ArrowRight className="w-4 h-4 text-[#164E3A]" />
              </Link>
            </motion.div>

            {/* 3-in-a-row KPI Strip */}
            <motion.div variants={reveal} className="pt-8 border-t border-[#111827]/10 grid grid-cols-3 gap-6">
              {t.kpis.map((kpi, index) => (
                <div key={kpi.label}>
                  <div
                    className={`text-2xl sm:text-4xl font-extrabold font-mono tabular-nums ${
                      index === 1
                        ? 'text-[#164E3A]'
                        : index === 2
                          ? 'text-emerald-600'
                          : 'text-[#111827]'
                    }`}
                  >
                    {index === 0 && <CountUp to={1.67} decimals={2} suffix="K" locale={locale} />}
                    {index === 1 && <CountUp to={1.05} decimals={2} prefix="≈" suffix="M" locale={locale} />}
                    {index === 2 && <CountUp to={0.35} decimals={2} suffix="%" locale={locale} />}
                  </div>
                  <div className="text-xs uppercase font-bold tracking-wider text-[#6B7280] pt-1">
                    {kpi.label}
                  </div>
                  <div className="text-xs text-[#9CA3AF] hidden sm:block">
                    {kpi.sub}
                  </div>
                </div>
              ))}
            </motion.div>

          </motion.div>

          {/* Right Column: Midnight Telemetry Widget */}
          <motion.div
            className="lg:col-span-5"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={reduceMotion ? undefined : { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <FloorTelemetryWidget />
          </motion.div>

        </div>
      </section>

      {/* 2. Managerial Principles Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 max-w-2xl">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
            {t.principlesKicker}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
            {t.principlesTitle}
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed">
            {t.principlesDesc}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10"
          variants={reduceMotion ? undefined : stagger(0, 0.07)}
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={viewportOnce}
        >
          {data.managerialPrinciples.map((principle) => (
            <motion.div
              key={principle.index}
              variants={reveal}
              className="card-surface p-7 rounded-2xl hover:border-[#164E3A]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-3xl font-extrabold font-mono text-[#164E3A]/40 block mb-4">
                  {principle.index}
                </span>
                <h3 className="text-xl font-bold text-[#111827] mb-2">
                  {principle.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 3. Featured Achievements & Case Studies Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#111827]/10">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
              {t.milestonesKicker}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
              {t.milestonesTitle}
            </h2>
          </div>
          <Link
            href="/achievements"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#164E3A] hover:text-[#11382A]"
          >
            <span>{t.milestonesLink}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {data.achievements.slice(0, 2).map((item) => (
            <div
              key={item.id}
              className="card-surface rounded-2xl p-7 flex flex-col justify-between hover:border-[#164E3A]/40 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#6B7280]">
                  <span className="font-mono font-bold text-[#164E3A]">
                    {item.category}
                  </span>
                  <span>{item.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#111827] leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-[#164E3A] font-semibold">
                  {item.metrics}
                </span>
                <span className="font-mono text-gray-400">
                  {item.sopRef}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Interactive Supervisor & Partner Endorsements */}
      <EndorsementSection />

      {/* 5. Pre-Footer Call to Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-midnight rounded-3xl p-8 sm:p-12 text-center space-y-6 text-white">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {t.preFooterTitle}
          </h2>
          <p className="text-base text-gray-300 max-w-xl mx-auto leading-relaxed">
            {t.preFooterDesc}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="px-6 py-3.5 text-sm font-semibold text-[#111827] bg-white rounded-xl hover:bg-gray-100 transition-all shadow-md"
            >
              {t.preFooterPrimary}
            </Link>
            <Link
              href="/experience"
              className="px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all"
            >
              {t.preFooterSecondary}
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
