'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Factory, Cpu, ShieldCheck, ArrowRight, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageProvider';

const COPY = {
  en: {
    name: 'Hafizh Maulidan',
    active: 'Active',
    subtitle: 'Dairy Manufacturing · Production & Quality',
    facility: 'FACILITY',
    facilityValue: 'RSI Tasikmalaya',
    kicker: 'DUAL-DISCIPLINE ADVANTAGE',
    kickerRight: 'Factory Floor × Tech',
    floorTitle: 'Floor Operations',
    floorSub: 'Dairy Process & SOP',
    floorItems: [
      { strong: '12+ Standardized SOPs', rest: ' from milk intake to cheese vat' },
      { strong: 'Cold Chain Integrity', rest: ' (2–8°C) Tasik → Bogor logistics' },
      { strong: 'CIP Sanitation & QA', rest: ': Chemical CIP cycles, Lactoscan, 0.35% reject' },
    ],
    systemsTitle: 'Systems & Tech',
    systemsSub: 'IoT, Data & Dashboards',
    systemsItems: [
      { strong: 'IoT Sensor Firmware', rest: ': ESP32 telemetry & IP65 modules' },
      { strong: 'Data & ML Analysis', rest: ': Python milk quality classification' },
      { strong: 'Factory Dashboards', rest: ': Next.js + Sheets real-time stock' },
    ],
    badge: 'FAO Antibiotics · BNSP Hardware Supervisor',
    link: 'Explore skills matrix',
  },
  id: {
    name: 'Hafizh Maulidan',
    active: 'Aktif',
    subtitle: 'Manufaktur Susu · Produksi & Kendali Mutu',
    facility: 'FASILITAS',
    facilityValue: 'RSI Tasikmalaya',
    kicker: 'KEUNGGULAN DUAL-DISIPLIN',
    kickerRight: 'Lantai Pabrik × Teknologi',
    floorTitle: 'Operasional Lantai',
    floorSub: 'Proses Susu & SOP',
    floorItems: [
      { strong: '12+ SOP Terstandar', rest: ' dari intake susu hingga cheese vat' },
      { strong: 'Integritas Rantai Dingin', rest: ' (2–8°C) logistik Tasik → Bogor' },
      { strong: 'Sanitasi CIP & QA', rest: ': Siklus kimia CIP, Lactoscan, tingkat reject 0,35%' },
    ],
    systemsTitle: 'Sistem & Teknologi',
    systemsSub: 'IoT, Data & Dashboard',
    systemsItems: [
      { strong: 'Firmware Sensor IoT', rest: ': telemetri ESP32 & modul IP65' },
      { strong: 'Analisis Data & ML', rest: ': klasifikasi mutu susu dengan Python' },
      { strong: 'Dashboard Pabrik', rest: ': stok real-time Next.js + Sheets' },
    ],
    badge: 'Antibiotik FAO · Supervisor Hardware BNSP',
    link: 'Jelajahi matriks keahlian',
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
          <div className="relative w-12 h-12 rounded-xl overflow-hidden ring-2 ring-emerald-500/30 shrink-0 bg-slate-800">
            <Image
              src="/profile-avatar.png"
              alt="Muhammad Hafizh Maulidan"
              fill
              className="object-cover object-top"
              sizes="48px"
              priority
            />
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
      <div className="mt-5 mb-4 flex items-center justify-between">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          {t.kicker}
        </span>
        <span className="text-[11px] font-mono text-gray-400">
          {t.kickerRight}
        </span>
      </div>

      {/* Dual Capabilities Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative z-10">

        {/* Domain 1: Factory Floor Operations */}
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-emerald-500/40 transition-colors space-y-2.5">
          <div className="flex items-center gap-2 text-emerald-300">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 border border-emerald-500/30">
              <Factory className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block leading-tight">
                {t.floorTitle}
              </span>
              <span className="text-[10px] text-gray-400 font-mono">
                {t.floorSub}
              </span>
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-gray-300 pt-1">
            {t.floorItems.map((item) => (
              <li key={item.strong} className="flex items-start gap-1.5 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>{item.strong}</strong>{item.rest}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Domain 2: Systems, IoT & Analytics */}
        <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-amber-500/40 transition-colors space-y-2.5">
          <div className="flex items-center gap-2 text-amber-300">
            <div className="p-1.5 rounded-lg bg-amber-500/20 border border-amber-500/30">
              <Cpu className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block leading-tight">
                {t.systemsTitle}
              </span>
              <span className="text-[10px] text-gray-400 font-mono">
                {t.systemsSub}
              </span>
            </div>
          </div>

          <ul className="space-y-1.5 text-xs text-gray-300 pt-1">
            {t.systemsItems.map((item) => (
              <li key={item.strong} className="flex items-start gap-1.5 leading-snug">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span><strong>{item.strong}</strong>{item.rest}</span>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Verified Badges Row */}
      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs relative z-10">
        <div className="flex items-center gap-2 text-gray-300 text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{t.badge}</span>
        </div>

        <Link
          href="/skills"
          className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          <span>{t.link}</span>
          <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
    </div>
  );
}
