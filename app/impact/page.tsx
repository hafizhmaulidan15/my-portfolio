'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Activity, Code2, ArrowRight, ClipboardCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import CountUp from '@/components/CountUp';
import { PORTFOLIO_DATA, PORTFOLIO_STATS } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { calculateCheeseYield, validateMilkQuality } from '@/lib/metrics';
import { useLanguage } from '@/components/LanguageProvider';
import { fadeUp, stagger, viewportOnce } from '@/lib/motion';

const COPY = {
  en: {
    kicker: 'PRODUCTION FLOOR IMPACT · MEASURED DATA',
    titleLead: 'Production impact &',
    titleAccent: 'operational metrics.',
    intro:
      'Real output, reject rates, and raw milk trends—grounded in production logs, with estimates labeled where a figure is derived rather than logged.',
    metrics: [
      {
        label: 'TOTAL MILK PROCESSED',
        value: '≈1.05M L',
        note: 'RSI 52,378 L logged (inventory reconciliation) + Mitrayasa ≈1.0M L (10–50K L/week over ~11 months)',
        color: 'text-[#111827]',
      },
      {
        label: 'DEFECT REJECT RATE',
        value: '0.35%',
        note: 'Cup 130ml & bottle line (RSI only): 183 L rejected of 52,378 L screened, target < 1.00%',
        color: 'text-emerald-600',
      },
      {
        label: 'MOZZARELLA PRODUCED',
        value: '1,670 pcs',
        note: 'First commercial cheese batches packaged @200g',
        color: 'text-amber-600',
      },
      {
        label: 'ACTIVE SOPS ON FLOOR',
        value: '12 SOPs',
        note: 'Full suite: intake, cheese vat, CIP, distribution',
        color: 'text-[#164E3A]',
      },
    ],
    toolKicker: 'INTERACTIVE TOOL',
    toolBadge: 'REACT LOGIC · CLIENT-SIDE',
    toolTitle: 'Floor Quality & Cheese Yield Verification',
    toolDesc: 'Test raw milk batch inputs to simulate curd yield percentage and laboratory grade classification.',
    fields: {
      milk: 'Raw Milk Volume (L)',
      cheese: 'Mozzarella Curd Output (Kg)',
      fat: 'Fat Content (%)',
      snf: 'SNF Content (%)',
      note: 'Use a dot for decimals (e.g. 4.20% fat, 8.35% SNF) to match lab log formatting.',
      alcohol: 'Alcohol Coagulation Test Passed (No acidity clot)',
    },
    outcome: 'CALCULATED OUTCOME',
    yieldLabel: 'Curd Yield Percentage:',
    gradeLabel: 'Quality Classification:',
    statusLabel: 'Intake Status:',
    accepted: 'Accepted for Processing',
    rejected: 'Batch Rejected',
    qcKicker: 'FIELD QC · DOCUMENTED DEVIATIONS',
    qcTitle: 'Quality Control & Troubleshooting Log',
    qcDesc:
      'Selected closed cases from the production logbook: what failed, why, what was done, and the SOP that changed.',
    issue: 'ISSUE',
    rootCause: 'Root cause',
    action: 'Action',
    result: 'Result',
    sopChange: 'SOP CHANGE',
    linkAchievements: 'Read Documented Achievements & Case Studies',
    linkContact: 'Discuss Operational Scale',
  },
  id: {
    kicker: 'DAMPAK LANTAI PRODUKSI · DATA TERUKUR',
    titleLead: 'Dampak produksi &',
    titleAccent: 'metrik operasional.',
    intro:
      'Output nyata, tingkat reject, dan tren susu segar—berpijak pada log produksi, dengan estimasi diberi label bila angka merupakan turunan, bukan catatan langsung.',
    metrics: [
      {
        label: 'TOTAL SUSU DIPROSES',
        value: '≈1,05M L',
        note: 'RSI 52.378 L tercatat (rekonsiliasi inventori) + Mitrayasa ≈1,0M L (10–50K L/minggu selama ~11 bulan)',
        color: 'text-[#111827]',
      },
      {
        label: 'TINGKAT REJECT DEFECT',
        value: '0,35%',
        note: 'Lini cup 130ml & botol (RSI saja): 183 L ditolak dari 52.378 L diperiksa, target < 1,00%',
        color: 'text-emerald-600',
      },
      {
        label: 'MOZZARELLA DIPRODUKSI',
        value: '1.670 pcs',
        note: 'Batch keju komersial RSI, dikemas @200g',
        color: 'text-amber-600',
      },
      {
        label: 'SOP AKTIF DI LANTAI',
        value: '12 SOP',
        note: 'Suite lengkap: intake, cheese vat, CIP, distribusi',
        color: 'text-[#164E3A]',
      },
    ],
    toolKicker: 'ALAT INTERAKTIF',
    toolBadge: 'LOGIKA REACT · SISI KLIEN',
    toolTitle: 'Verifikasi Mutu Lantai & Yield Keju',
    toolDesc: 'Uji input batch susu segar untuk menyimulasikan persentase curd yield dan klasifikasi grade laboratorium.',
    fields: {
      milk: 'Volume Susu Segar (L)',
      cheese: 'Output Curd Mozzarella (Kg)',
      fat: 'Kandungan Fat (%)',
      snf: 'Kandungan SNF (%)',
      note: 'Gunakan titik untuk desimal (mis. 4.20% fat, 8.35% SNF) sesuai format log lab.',
      alcohol: 'Lolos Uji Koagulasi Alkohol (Tidak ada gumpalan asam)',
    },
    outcome: 'HASIL PERHITUNGAN',
    yieldLabel: 'Persentase Curd Yield:',
    gradeLabel: 'Klasifikasi Mutu:',
    statusLabel: 'Status Intake:',
    accepted: 'Diterima untuk Diproses',
    rejected: 'Batch Ditolak',
    qcKicker: 'QC LAPANGAN · DEVIASI TERDOKUMENTASI',
    qcTitle: 'Log Kendali Mutu & Troubleshooting',
    qcDesc:
      'Kasus tertutup pilihan dari logbook produksi: apa yang gagal, mengapa, apa yang dilakukan, dan SOP yang berubah.',
    issue: 'MASALAH',
    rootCause: 'Akar masalah',
    action: 'Tindakan',
    result: 'Hasil',
    sopChange: 'PERUBAHAN SOP',
    linkAchievements: 'Baca Pencapaian & Studi Kasus Terdokumentasi',
    linkContact: 'Diskusikan Skala Operasional',
  },
};

export default function ImpactPage() {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const reveal = reduceMotion ? undefined : fadeUp;

  // Interactive floor simulation state
  const [simMilk, setSimMilk] = useState<number>(500);
  const [simCheese, setSimCheese] = useState<number>(42.2);
  const [simFat, setSimFat] = useState<number>(4.1);
  const [simSnf, setSimSnf] = useState<number>(8.3);
  const [alcoholPass, setAlcoholPass] = useState<boolean>(true);

  const calculatedYield = calculateCheeseYield(simMilk, simCheese);
  const qualityEvaluation = validateMilkQuality(simFat, simSnf, alcoholPass, lang);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

      {/* 1. Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
          <Activity className="w-3.5 h-3.5" />
          <span>{t.kicker}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
          {t.titleLead} <span className="text-[#164E3A]">{t.titleAccent}</span>
        </h1>
        <p className="text-lg text-[#4B5563] leading-relaxed">
          {t.intro}
        </p>
      </div>

      {/* 2. Top Metric Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={reduceMotion ? undefined : stagger(0, 0.07)}
        initial={reduceMotion ? false : 'hidden'}
        whileInView={reduceMotion ? undefined : 'show'}
        viewport={viewportOnce}
      >
        {t.metrics.map((metric, index) => (
          <motion.div
            key={metric.label}
            variants={reveal}
            className={`card-surface p-6 rounded-2xl space-y-2 border-t-4 ${
              index === 0
                ? 'border-t-[#164E3A]'
                : index === 1
                  ? 'border-t-emerald-600'
                  : index === 2
                    ? 'border-t-amber-500'
                    : 'border-t-[#164E3A]'
            }`}
          >
            <span className="text-xs font-mono font-bold uppercase text-gray-400">
              {metric.label}
            </span>
            <div className={`text-3xl font-extrabold font-mono tabular-nums ${metric.color}`}>
               {index === 0 && <CountUp to={PORTFOLIO_STATS.milkTotalLiters / 1_000_000} decimals={2} prefix="≈" suffix="M L" locale={locale} />}
              {index === 1 && <CountUp to={PORTFOLIO_STATS.rejectRatePct} decimals={2} suffix="%" locale={locale} />}
              {index === 2 && <CountUp to={PORTFOLIO_STATS.mozzarellaPieces} decimals={0} suffix=" pcs" locale={locale} />}
              {index === 3 && <CountUp to={PORTFOLIO_STATS.sopCount} decimals={0} suffix={lang === 'id' ? ' SOP' : ' SOPs'} locale={locale} />}
            </div>
            <p className="text-xs text-[#6B7280]">
              {metric.note}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* 3. Interactive Floor Quality & Yield Calculator */}
      <div className="card-surface p-8 sm:p-10 rounded-3xl space-y-8 border border-gray-200">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
              {t.toolKicker}
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#111827]/5 border border-gray-200 text-[10px] font-mono font-semibold text-[#4B5563]">
              <Code2 className="w-3 h-3" />
              {t.toolBadge}
            </span>
          </div>
          <h2 className="text-2xl font-bold text-[#111827] mt-1">
            {t.toolTitle}
          </h2>
          <p className="text-sm text-[#4B5563] mt-1">
            {t.toolDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-bold uppercase text-gray-700 block mb-1">
                {t.fields.milk}
              </label>
              <input
                type="number"
                value={simMilk}
                onChange={(e) => setSimMilk(Math.max(1, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-[#FAF8F5] text-sm font-mono font-semibold"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-gray-700 block mb-1">
                {t.fields.cheese}
              </label>
              <input
                type="number"
                step="0.1"
                value={simCheese}
                onChange={(e) => setSimCheese(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-[#FAF8F5] text-sm font-mono font-semibold"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-gray-700 block mb-1">
                {t.fields.fat}
              </label>
              <input
                type="number"
                step="0.05"
                value={simFat}
                onChange={(e) => setSimFat(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-[#FAF8F5] text-sm font-mono font-semibold"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase text-gray-700 block mb-1">
                {t.fields.snf}
              </label>
              <input
                type="number"
                step="0.05"
                value={simSnf}
                onChange={(e) => setSimSnf(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 bg-[#FAF8F5] text-sm font-mono font-semibold"
              />
            </div>

            <p className="sm:col-span-2 text-[11px] text-gray-500">
              {t.fields.note}
            </p>

            <div className="sm:col-span-2 flex items-center gap-3 pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-800">
                <input
                  type="checkbox"
                  checked={alcoholPass}
                  onChange={(e) => setAlcoholPass(e.target.checked)}
                  className="w-4 h-4 text-[#164E3A] rounded border-gray-300 focus:ring-[#164E3A]"
                />
                <span>{t.fields.alcohol}</span>
              </label>
            </div>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-5 card-midnight p-6 rounded-2xl text-white space-y-4">
            <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 block font-semibold">
              {t.outcome}
            </span>

            <div className="flex items-baseline justify-between pb-3 border-b border-white/10">
              <span className="text-sm text-gray-300">{t.yieldLabel}</span>
              <motion.span
                key={calculatedYield}
                initial={reduceMotion ? false : { opacity: 0.6, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="text-3xl font-mono font-extrabold text-amber-400 tabular-nums"
              >
                {calculatedYield}%
              </motion.span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">{t.gradeLabel}</span>
                <motion.span
                  layout={!reduceMotion}
                  className={`font-mono font-bold px-2 py-0.5 rounded ${
                    qualityEvaluation.grade === 'Tier 1'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : qualityEvaluation.grade === 'Tier 2'
                      ? 'bg-blue-500/20 text-blue-300'
                      : 'bg-rose-500/20 text-rose-300'
                  }`}
                >
                  {qualityEvaluation.grade}
                </motion.span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-gray-400">{t.statusLabel}</span>
                <motion.span layout={!reduceMotion} className="font-semibold text-white">
                  {qualityEvaluation.passed ? t.accepted : t.rejected}
                </motion.span>
              </div>
            </div>

            <motion.p
              key={qualityEvaluation.notes}
              initial={reduceMotion ? false : { opacity: 0.7 }}
              animate={{ opacity: 1 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.2 }}
              className="text-xs text-gray-400 pt-2 border-t border-white/10 leading-relaxed"
            >
              {qualityEvaluation.notes}
            </motion.p>
          </div>
        </div>
      </div>

      {/* 4. QC & Troubleshooting Case Files */}
      <div className="space-y-6">
        <div className="border-b border-[#111827]/10 pb-4">
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
            <ClipboardCheck className="w-4 h-4" />
            <span>{t.qcKicker}</span>
          </div>
          <h2 className="text-2xl font-bold text-[#111827] mt-1">
            {t.qcTitle}
          </h2>
          <p className="text-sm text-[#4B5563]">
            {t.qcDesc}
          </p>
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={reduceMotion ? undefined : stagger(0, 0.08)}
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'show'}
          viewport={viewportOnce}
        >
          {data.qcCaseFiles.map((entry) => (
            <motion.div
              key={entry.id}
              variants={reveal}
              className="card-surface p-6 rounded-2xl space-y-4 border border-gray-200 hover:border-[#164E3A]/40 transition-colors"
            >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100">
                <span className="text-xs font-mono text-gray-500">
                  {entry.id} · {entry.date}
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-[#164E3A] font-mono font-bold text-[10px]">
                  {entry.status}
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-gray-400 tracking-wider block">
                  {t.issue}
                </span>
                <p className="text-sm font-semibold text-[#111827] leading-relaxed">
                  {entry.issue}
                </p>
              </div>

              <dl className="space-y-2.5 text-xs">
                <div>
                  <dt className="font-mono uppercase font-bold text-gray-400 tracking-wider text-[10px]">
                    {t.rootCause}
                  </dt>
                  <dd className="text-[#4B5563] leading-relaxed">{entry.rootCause}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase font-bold text-gray-400 tracking-wider text-[10px]">
                    {t.action}
                  </dt>
                  <dd className="text-[#4B5563] leading-relaxed">{entry.action}</dd>
                </div>
                <div>
                  <dt className="font-mono uppercase font-bold text-gray-400 tracking-wider text-[10px]">
                    {t.result}
                  </dt>
                  <dd className="text-[#111827] font-medium leading-relaxed">{entry.result}</dd>
                </div>
              </dl>

              <div className="pt-3 border-t border-gray-100 space-y-1">
                <span className="text-[10px] font-mono uppercase font-bold text-[#164E3A] tracking-wider block">
                  {t.sopChange}
                </span>
                <p className="text-xs text-[#4B5563] leading-relaxed">{entry.sopChange}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-[#111827]/10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/achievements"
          className="inline-flex items-center gap-2 -mx-3 px-3 py-2 rounded-lg text-sm font-bold text-[#164E3A] border border-transparent hover:text-[#11382A] hover:bg-emerald-50 hover:border-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E3A]/40 transition-colors"
        >
          <span>{t.linkAchievements}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/contact"
          className="px-5 py-2.5 text-xs font-semibold text-white bg-[#164E3A] rounded-lg hover:bg-[#11382A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#164E3A]/40 focus-visible:ring-offset-2 transition-colors"
        >
          {t.linkContact}
        </Link>
      </div>

    </div>
  );
}
