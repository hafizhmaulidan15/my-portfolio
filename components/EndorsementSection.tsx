'use client';

import { useState } from 'react';
import { Quote, CheckCircle2, UserCheck, ShieldCheck, Factory, Truck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from './LanguageProvider';
import { springSnappy } from '@/lib/motion';

const COPY = {
  en: {
    kicker: 'SUPERVISOR & PARTNER ENDORSEMENTS',
    headingLead: 'Validated on the floor,',
    headingAccent: 'proven in production.',
    description:
      'Firsthand evaluations from the technical cheese consultant and the raw milk cooperative leadership partnering on the production line.',
    verified: 'Verified Collaborative Work',
  },
  id: {
    kicker: 'ENDORSEMENT SUPERVISOR & MITRA',
    headingLead: 'Tervalidasi di lantai,',
    headingAccent: 'terbukti dalam produksi.',
    description:
      'Evaluasi langsung dari konsultan keju teknis dan kepemimpinan koperasi susu segar yang bermitra di lini produksi.',
    verified: 'Kolaborasi Kerja Terverifikasi',
  },
};

export default function EndorsementSection() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;
  const endorsements = data.endorsements;
  const current = endorsements[activeTab];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="space-y-6">

        {/* Section Header with Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2 border-b border-[#111827]/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
              {t.headingLead} <span className="text-[#164E3A]">{t.headingAccent}</span>
            </h2>
            <p className="text-sm text-[#4B5563] max-w-xl">
              {t.description}
            </p>
          </div>

          {/* Interactive Tab Switcher */}
          <div className="flex items-center p-1.5 bg-white border border-[#111827]/10 rounded-2xl shadow-sm self-start md:self-auto shrink-0 gap-1.5">
            {endorsements.map((item, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(idx)}
                  className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/60'
                  }`}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="endorsement-tab"
                      className="absolute inset-0 rounded-xl bg-[#164E3A] shadow-sm"
                      transition={reduceMotion ? { duration: 0 } : springSnappy}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    {idx === 0 ? (
                      <Factory className={`w-3.5 h-3.5 ${isActive ? 'text-emerald-300' : 'text-gray-400'}`} />
                    ) : (
                      <Truck className={`w-3.5 h-3.5 ${isActive ? 'text-amber-300' : 'text-gray-400'}`} />
                    )}
                    <span>{item.tag}</span>
                    <span className={`text-[10px] font-mono opacity-80 hidden sm:inline ${isActive ? 'text-emerald-200' : 'text-gray-400'}`}>
                      ({item.author.split(' ')[0]})
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Endorsement Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FAF8F5] border border-[#164E3A]/20 shadow-sm relative overflow-hidden">
          {/* Subtle decorative background watermark */}
          <Quote className="absolute -bottom-8 -right-8 w-48 h-48 text-[#164E3A]/5 pointer-events-none" />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0, transition: { duration: 0.1 } } : { opacity: 0, y: -6 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 max-w-4xl space-y-6"
            >
              {/* Top pill tag & domain */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-white border border-[#164E3A]/20 text-xs font-mono font-bold text-[#164E3A] shadow-2xl">
                  {current.domain.toUpperCase()}
                </span>
                <span className="text-xs text-[#6B7280] font-mono">
                  {current.relationship}
                </span>
              </div>

              {/* Key highlight sentence */}
              <div className="p-3.5 rounded-xl bg-[#164E3A]/5 border border-[#164E3A]/10 text-xs sm:text-sm font-semibold text-[#164E3A] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{current.highlight}</span>
              </div>

              {/* Main Quote */}
              <blockquote className="text-lg sm:text-2xl font-medium text-[#111827] leading-relaxed text-pretty">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Author Profile Bio */}
              <div className="pt-4 border-t border-gray-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#164E3A] text-white flex items-center justify-center font-bold font-mono text-sm shadow-sm shrink-0">
                    {current.author
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#111827]">
                      {current.author}
                    </div>
                    <div className="text-xs text-[#4B5563] font-medium">
                      {current.role} · <span className="text-[#164E3A]">{current.organization}</span>
                    </div>
                  </div>
                </div>

                {/* Verified Relationship Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-mono text-gray-700 shadow-sm self-start sm:self-auto">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t.verified}</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
