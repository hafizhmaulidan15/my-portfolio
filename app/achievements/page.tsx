'use client';

import Link from 'next/link';
import { Award, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from '@/components/LanguageProvider';

const COPY = {
  en: {
    kicker: 'PROVEN WINS · MEASURED OUTCOMES',
    titleLead: 'Achievements &',
    titleAccent: 'operational milestones.',
    intro:
      'Record professional wins, metrics improved, and impact delivered on the factory floor. Grounded in standardized procedures and documented batch outcomes.',
    reference: 'Reference',
    verified: 'Verified Outcome',
    closingTitle: 'Standardization as Competitive Advantage',
    closingText:
      'At Rumah Susu Indonesia, achievements are not one-off heroic efforts. Every breakthrough is codified into an SOP, reviewed with operators, and embedded in permanent production report templates—ensuring consistency and quality long after the initial rollout.',
    linkContact: 'Get in Touch for Operations Roles',
    linkExperience: 'Review Career Timeline',
  },
  id: {
    kicker: 'KEMENANGAN TERBUKTI · HASIL TERUKUR',
    titleLead: 'Pencapaian &',
    titleAccent: 'tonggak operasional.',
    intro:
      'Mencatat kemenangan profesional, metrik yang meningkat, dan dampak yang dihadirkan di lantai pabrik. Berpijak pada prosedur terstandar dan hasil batch terdokumentasi.',
    reference: 'Referensi',
    verified: 'Hasil Terverifikasi',
    closingTitle: 'Standardisasi sebagai Keunggulan Kompetitif',
    closingText:
      'Di Rumah Susu Indonesia, pencapaian bukan upaya heroik sekali jalan. Setiap terobosan dikodifikasikan ke dalam SOP, ditinjau bersama operator, dan ditanamkan dalam template laporan produksi permanen—memastikan konsistensi dan mutu jauh setelah peluncuran awal.',
    linkContact: 'Hubungi untuk Peran Operasional',
    linkExperience: 'Tinjau Linimasa Karier',
  },
};

export default function AchievementsPage() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
          <Award className="w-3.5 h-3.5" />
          <span>{t.kicker}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
          {t.titleLead} <span className="text-[#164E3A]">{t.titleAccent}</span>
        </h1>
        <p className="text-lg text-[#4B5563] leading-relaxed">
          {t.intro}
        </p>
      </div>

      {/* 2. Case Studies List */}
      <div className="space-y-8">
        {data.achievements.map((item, idx) => {
          // The verified outcome is always the last point, in both languages.
          const points = item.points ?? [];
          const verifiedOutcome = points[points.length - 1];
          const keyPoints = points.slice(0, -1);

          return (
            <div
              key={item.id}
              className="card-surface p-8 sm:p-10 rounded-3xl space-y-6 hover:border-[#164E3A]/40 transition-all border border-gray-200"
            >
              {/* Top row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-[#164E3A] text-white flex items-center justify-center font-mono font-bold text-xs">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-emerald-50 text-[#164E3A] border border-emerald-200">
                    {item.category}
                  </span>
                  <span className="text-xs font-mono text-gray-400">
                    {item.date}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-gray-500">
                  <FileText className="w-3.5 h-3.5 text-[#164E3A]" />
                  <span>{t.reference}: {item.sopRef}</span>
                </div>
              </div>

              {/* Title & Key Points */}
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] leading-snug">
                  {item.title}
                </h2>

                <ul className="space-y-3">
                  {keyPoints.map((point) => (
                    <li key={point.label} className="flex gap-3">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#164E3A] shrink-0" />
                      <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
                        <span className="font-bold text-[#111827]">{point.label}:</span>{' '}
                        {point.description}
                      </p>
                    </li>
                  ))}
                </ul>

                {verifiedOutcome && (
                  <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono uppercase font-bold tracking-wider text-[#164E3A] block">
                        {t.verified}
                      </span>
                      <p className="text-sm font-semibold text-[#111827] leading-relaxed">
                        {verifiedOutcome.description}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Standards & Architecture Note */}
      <div className="card-midnight rounded-3xl p-8 sm:p-10 text-white space-y-4">
        <h3 className="text-2xl font-bold">
          {t.closingTitle}
        </h3>
        <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">
          {t.closingText}
        </p>
      </div>

      {/* Navigation Footer */}
      <div className="pt-8 border-t border-[#111827]/10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#164E3A] hover:text-[#11382A]"
        >
          <span>{t.linkContact}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <Link
          href="/experience"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#111827] hover:text-[#164E3A]"
        >
          <span>{t.linkExperience}</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
