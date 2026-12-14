'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Layers, Factory, Cpu, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from '@/components/LanguageProvider';
import { fadeUp, springSnappy, stagger, viewportOnce } from '@/lib/motion';

const COPY = {
  en: {
    kicker: 'TECHNICAL & OPERATIONAL CAPABILITIES',
    titleLead: 'Operations, Process &',
    titleAccent: 'Systems Engineering.',
    intro:
      'Bridging the physical factory floor and digital intelligence: dairy science, cold chain rigor, IoT sensor telemetry, and automated quality logging.',
    filters: { all: 'All Disciplines', dairy: 'Dairy Operations', tech: 'Systems & IoT' },
    mlKicker: 'CROSS-DISCIPLINARY INNOVATION',
    mlTitle: 'Milk Quality Grade Prediction via Machine Learning',
    mlBadge: 'Random Forest & XGBoost',
    mlDesc:
      'Trained predictive ML models on 7 core laboratory parameters: Fat, SNF, Density, Added Water, Freezing Point, Protein, and Lactose. The system provides real-time grade classification for incoming raw milk batches—allowing operators to route premium lots directly to high-margin cheese vats while rejecting substandard milk before offloading.',
    mlStats: [
      { label: 'PARAMETERS', value: '7 Core Tests', accent: 'text-emerald-300' },
      { label: 'MODEL ARCHITECTURE', value: 'RF / XGBoost', accent: 'text-white' },
      { label: 'PREDICTION SPEED', value: '< 200 ms', accent: 'text-white' },
      { label: 'DEPLOYMENT', value: 'Dashboard Live', accent: 'text-amber-300' },
    ],
    linkImpact: 'Explore Live Production Impact & Telemetry',
    linkContact: 'Discuss Technical Requirements',
  },
  id: {
    kicker: 'KAPABILITAS TEKNIS & OPERASIONAL',
    titleLead: 'Operasional, Proses &',
    titleAccent: 'Rekayasa Sistem.',
    intro:
      'Menjembatani lantai pabrik fisik dan kecerdasan digital: ilmu susu, ketelitian rantai dingin, telemetri sensor IoT, dan pencatatan mutu otomatis.',
    filters: { all: 'Semua Disiplin', dairy: 'Operasional Susu', tech: 'Sistem & IoT' },
    mlKicker: 'INOVASI LINTAS DISIPLIN',
    mlTitle: 'Prediksi Grade Mutu Susu dengan Machine Learning',
    mlBadge: 'Random Forest & XGBoost',
    mlDesc:
      'Melatih model ML prediktif pada 7 parameter laboratorium inti: Fat, SNF, Densitas, Air Tambahan, Titik Beku, Protein, dan Laktosa. Sistem memberikan klasifikasi grade real-time untuk batch susu segar yang masuk—memungkinkan operator mengarahkan lot premium langsung ke cheese vat bermargin tinggi sekaligus menolak susu di bawah standar sebelum dibongkar.',
    mlStats: [
      { label: 'PARAMETER', value: '7 Uji Inti', accent: 'text-emerald-300' },
      { label: 'ARSITEKTUR MODEL', value: 'RF / XGBoost', accent: 'text-white' },
      { label: 'KECEPATAN PREDIKSI', value: '< 200 ms', accent: 'text-white' },
      { label: 'DEPLOYMENT', value: 'Dashboard Live', accent: 'text-amber-300' },
    ],
    linkImpact: 'Jelajahi Dampak Produksi & Telemetri Langsung',
    linkContact: 'Diskusikan Kebutuhan Teknis',
  },
};

export default function SkillsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'dairy' | 'tech'>('all');
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;

  // Keep the original index so the factory/CPU icon stays correct when filtered.
  const allCategories = data.skillsData.map((category, index) => ({ category, index }));
  const filteredCategories = allCategories.filter(({ index }) =>
    activeTab === 'all' ? true : activeTab === 'dairy' ? index === 0 : index === 1
  );
  const reveal = reduceMotion ? undefined : fadeUp;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

      {/* 1. Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
          <Layers className="w-3.5 h-3.5" />
          <span>{t.kicker}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
          {t.titleLead} <span className="text-[#164E3A]">{t.titleAccent}</span>
        </h1>
        <p className="text-lg text-[#4B5563] leading-relaxed">
          {t.intro}
        </p>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white border border-[#111827]/10 rounded-xl max-w-full sm:max-w-fit mt-4">
          {(['all', 'dairy', 'tech'] as const).map((key) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                  active ? 'text-white' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skills-filter"
                    className="absolute inset-0 rounded-lg bg-[#164E3A] shadow-sm"
                    transition={reduceMotion ? { duration: 0 } : springSnappy}
                  />
                )}
                <span className="relative z-10">{t.filters[key]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Skills Grid */}
      <div className="space-y-14">
        <AnimatePresence initial={false} mode="popLayout">
          {filteredCategories.map(({ category, index: categoryIndex }) => (
            <motion.div
              key={category.title}
              layout={!reduceMotion}
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0, transition: { duration: 0.1 } } : { opacity: 0, y: -8 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="border-b border-[#111827]/10 pb-4">
                <div className="flex items-center gap-2">
                  {categoryIndex === 0 ? (
                    <Factory className="w-5 h-5 text-[#164E3A]" />
                  ) : (
                    <Cpu className="w-5 h-5 text-[#164E3A]" />
                  )}
                  <h2 className="text-2xl font-bold text-[#111827]">
                    {category.title}
                  </h2>
                </div>
                <p className="text-sm text-[#4B5563] mt-1">
                  {category.subtitle}
                </p>
              </div>

              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                variants={reduceMotion ? undefined : stagger(0, 0.04)}
                initial={reduceMotion ? false : 'hidden'}
                whileInView={reduceMotion ? undefined : 'show'}
                viewport={viewportOnce}
              >
                {category.items.map((item) => (
                  <motion.div
                    key={item.name}
                    layout={!reduceMotion}
                    variants={reveal}
                    className="card-surface p-6 rounded-2xl space-y-3 hover:border-[#164E3A]/40 transition-colors flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold text-[#111827] leading-snug">
                          {item.name}
                        </h3>
                        {item.badge && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-[#164E3A] border border-emerald-200/60 font-semibold whitespace-nowrap">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#4B5563] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* 3. Deep Dive Callout: Milk Quality Machine Learning Integration */}
      <div className="card-midnight rounded-3xl p-8 sm:p-10 text-white space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400">
              {t.mlKicker}
            </span>
            <h3 className="text-2xl font-bold text-white mt-1">
              {t.mlTitle}
            </h3>
          </div>
          <span className="text-xs font-mono px-3 py-1 rounded bg-white/10 text-gray-300 border border-white/10 self-start sm:self-auto">
            {t.mlBadge}
          </span>
        </div>

        <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
          {t.mlDesc}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
          {t.mlStats.map((stat) => (
            <div key={stat.label} className="p-3 rounded-xl bg-white/5 border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">{stat.label}</span>
              <span className={`text-base font-bold font-mono ${stat.accent}`}>{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-[#111827]/10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/impact"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#164E3A] hover:text-[#11382A]"
        >
          <span>{t.linkImpact}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/contact"
          className="px-5 py-2.5 text-xs font-semibold text-white bg-[#164E3A] rounded-lg hover:bg-[#11382A] transition-colors"
        >
          {t.linkContact}
        </Link>
      </div>

    </div>
  );
}
