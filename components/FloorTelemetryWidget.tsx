'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, MapPin, Milk, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_STATS } from '@/lib/data';
import { useLanguage } from './LanguageProvider';

const COPY = {
  en: {
    name: 'Hafizh Maulidan',
    active: 'Work-ready',
    subtitle: 'Dairy Manufacturing · Production & Quality',
    facility: 'FACILITY',
    facilityValue: 'RSI Tasikmalaya',
    kicker: 'WORK-READY · FARM & DAIRY OPERATIONS',
    kickerRight: 'Hands-on proof',
    items: [
      {
        strong: '10,000–50,000 L/week raw milk reception',
        rest: ' · container-level intake checks before production.',
      },
      {
        strong: 'Mastitis, antibiotic & adulteration screening',
        rest: ' · pH, peroxide/carbonate, residue, and mastitis checks on incoming milk.',
      },
      {
        strong: 'CIP sanitation & 12 SOPs on floor',
        rest: ' · pre/post-production CIP cycles and documented operating discipline.',
      },
      {
        strong: 'Cold chain control',
        rest: ' · 2–4 °C at plant storage, 2–8 °C during transit.',
      },
      {
        strong: '0.35% reject rate (RSI line)',
        rest: ' · 183 L rejected out of 52,378 L screened (RSI, low risk, accepted).',
      },
    ],
    badge: 'FAO Antibiotics · BNSP Certified',
    link: 'See proof of impact',
  },
  id: {
    name: 'Hafizh Maulidan',
    active: 'Siap kerja',
    subtitle: 'Manufaktur Susu · Produksi & Kendali Mutu',
    facility: 'FASILITAS',
    facilityValue: 'RSI Tasikmalaya',
    kicker: 'SIAP KERJA · OPERASIONAL FARM & SUSU',
    kickerRight: 'Bukti lapangan',
    items: [
      {
        strong: 'Penerimaan susu 10.000–50.000 L/minggu',
        rest: ' · pemeriksaan intake per kontainer sebelum masuk produksi.',
      },
      {
        strong: 'Skrining mastitis, residu antibiotik & pemalsuan',
        rest: ' · cek pH, peroksida/karbonat, residu, dan mastitis pada susu masuk.',
      },
      {
        strong: 'Sanitasi CIP & 12 SOP di lantai',
        rest: ' · siklus CIP sebelum/sesudah produksi dan disiplin kerja terdokumentasi.',
      },
      {
        strong: 'Kendali rantai dingin',
        rest: ' · 2–4 °C di penyimpanan pabrik, 2–8 °C saat transit.',
      },
      {
        strong: 'Tingkat reject 0,35% (lini RSI)',
        rest: ' · 183 L ditolak dari 52.378 L yang diperiksa (RSI, risiko rendah, diterima).',
      },
    ],
    badge: 'Antibiotik FAO · Tersertifikasi BNSP',
    link: 'Lihat bukti dampak',
  },
};

export default function FloorTelemetryWidget() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <div className="card-midnight rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-2xl border border-white/10">
      {/* Ambient background glow accents */}
      <div className="absolute -top-24 -right-24 w-60 h-60 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Profile & Positioning Header */}
      <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-3.5">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 ring-2 ring-emerald-500/30"
            aria-label="Profile icon"
          >
            <Milk className="h-6 w-6 text-emerald-300" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-white tracking-tight">
                {t.name}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                {t.active}
              </span>
            </div>
            <span className="text-xs text-gray-300 block font-medium">
              {t.subtitle}
            </span>
          </div>
        </div>

        <div className="hidden sm:flex flex-col items-end text-right">
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
            {t.facility}
          </span>
          <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1 pt-0.5">
            <MapPin className="w-3 h-3" />
            {t.facilityValue}
          </span>
        </div>
      </div>

      {/* Kicker badge */}
      <div className="mt-5 mb-4 flex items-center justify-between gap-3">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400">
          {t.kicker}
        </span>
        <span className="hidden sm:inline text-[11px] font-mono text-gray-400 shrink-0">
          {t.kickerRight}
        </span>
      </div>

      {/* Single proof panel */}
      <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 relative z-10">
        <ul className="space-y-2.5 text-xs text-gray-300">
          {t.items.map((item) => (
            <li key={item.strong} className="flex items-start gap-2 leading-snug">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">{item.strong}</strong>
                <span className="text-gray-300">{item.rest}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Verified Badges Row */}
      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs relative z-10">
        <div className="flex items-center gap-2 text-gray-300 text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{t.badge}</span>
        </div>

        <Link
          href="/impact"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span>{t.link}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
