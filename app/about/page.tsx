'use client';

import Link from 'next/link';
import {
  ArrowRight,
  UserCheck,
  Compass,
  GraduationCap,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from '@/components/LanguageProvider';

const COPY = {
  en: {
    kicker: 'DAIRY MANUFACTURING · OPERATIONS',
    titleLead: 'Leadership with',
    titleAccent: 'operational rigor.',
    intro:
      'Managing operations at one Tasikmalaya dairy plant under two employers, with people, process, and product aligned. From raw milk reception testing to cold-chain reliability, every decision ties to repeatable scale.',
    narrativeTitle: 'From the Floor Up: Building Systems That Run',
    narrative: [
      'Running the Tasikmalaya unit is a management job before it is a technical one: targets, people, and process. Commissioning the plant meant building the team from zero, assigning shift ownership, and turning 12 procedures into daily habits across intake, pasteurization, cheese making, packaging, and cold chain. My test of a manager is simple — the line runs the same way whether or not I am in the room.',
      'Product development happens on the same floor. I run trial batches for mozzarella and cheddar, adjust acidification, salt, and moisture against stretch, texture, and yield targets, and scale a formula only once it repeats. Every trial is logged, so a change in the product can be traced back to pH, temperature, or milk quality instead of guesswork.',
      'Most days, the work is problem solving. When a batch fails the alcohol test, over-salts, or will not stretch, the task is to find the process cause, recover what can be recovered, and change the SOP so the same fault does not return. That loop — intake QC, vat control, deviation review — is dairy processing at its core: milk in, stable product out, waste and risk held down. The digital tools I build exist to keep that loop visible.',
    ],
    anzParagraph:
      "Building on hands-on plant operations in West Java, my next step focuses on the Australia and New Zealand (ANZ) dairy and agribusiness sector. I am preparing for hands-on dairy processing, quality assurance, and farm operations roles in regional Australia under the Working Holiday Visa (Subclass 462) pathway (requiring no employer sponsorship), alongside pursuing postgraduate Master's studies in Agribusiness Management in New Zealand to connect floor-level quality systems with international dairy supply chains.",
    mandateTitle: 'The Operations Mandate',
    profileKicker: 'OPERATIONAL PROFILE',
    currentRoles: 'Current Roles',
    foundation: 'Academic & Technical Foundation',
    base: 'Production & Distribution Base',
    baseHub: 'Tasikmalaya · Production Hub',
    baseDetail: 'Supplying Bogor, Lampung, and Sukabumi through cold chain transit',
    coreCerts: 'Core Certifications',
    moreCerts: 'more credentials',
    academicKicker: 'ACADEMIC FOUNDATION',
    academicTitle: 'Where the systems thinking started',
    academicDesc:
      'Formal training in computer engineering technology, applied to production problems rather than left in the classroom.',
    coursework: 'RELEVANT COURSEWORK',
    pillarsKicker: 'CORE DISCIPLINE',
    pillarsTitle: 'The 4 Operational Pillars',
    pillarsDescLead: 'How we maintain',
    pillarsDescAccent: '0.35% reject rates',
    pillarsDescRest: 'and zero transit curd losses across dozens of batches.',
    linkExperience: 'Explore Career Experience & Timeline',
    linkContact: 'Discuss an Operations Role',
  },
  id: {
    kicker: 'MANUFAKTUR SUSU · OPERASIONAL',
    titleLead: 'Kepemimpinan dengan',
    titleAccent: 'ketelitian operasional.',
    intro:
      'Mengelola operasional di satu pabrik susu Tasikmalaya di bawah dua perusahaan, dengan manusia, proses, dan produk yang selaras. Dari uji penerimaan susu segar hingga keandalan rantai dingin, setiap keputusan bermuara pada skala yang dapat diulang.',
    narrativeTitle: 'Dari Lantai Produksi: Membangun Sistem yang Berjalan',
    narrative: [
      'Menjalankan unit Tasikmalaya adalah pekerjaan manajemen sebelum menjadi pekerjaan teknis: target, orang, dan proses. Commissioning pabrik berarti membangun tim dari nol, menetapkan kepemilikan shift, dan mengubah 12 prosedur menjadi kebiasaan harian di seluruh intake, pasteurisasi, pembuatan keju, pengemasan, dan rantai dingin. Ujian saya sebagai manajer sederhana — lini berjalan dengan cara yang sama, ada atau tidak ada saya di ruangan.',
      'Pengembangan produk terjadi di lantai yang sama. Saya menjalankan batch uji untuk mozzarella dan cheddar, menyesuaikan acidifikasi, garam, dan kelembapan terhadap target stretch, tekstur, dan yield, lalu memperbesar skala formula hanya setelah hasilnya dapat diulang. Setiap uji dicatat, sehingga perubahan produk dapat dilacak kembali ke pH, suhu, atau mutu susu, bukan tebakan.',
      'Sebagian besar hari, pekerjaannya adalah memecahkan masalah. Ketika batch gagal uji alkohol, terlalu asin, atau tidak mau stretch, tugasnya adalah menemukan penyebab proses, memulihkan apa yang bisa dipulihkan, dan mengubah SOP agar kesalahan yang sama tidak terulang. Siklus itu — QC intake, kendali vat, tinjauan deviasi — adalah inti pengolahan susu: susu masuk, produk stabil keluar, limbah dan risiko ditekan. Alat digital yang saya bangun ada untuk menjaga siklus itu tetap terlihat.',
    ],
    anzParagraph:
      'Berangkat dari pengalaman operasional pabrik susu di Jawa Barat, langkah saya berikutnya berfokus pada sektor industri susu dan agribisnis di Australia dan Selandia Baru (ANZ). Saya siap berkontribusi dalam peran pengolahan susu, penjaminan mutu (QA/QC), dan operasional peternakan di wilayah regional Australia melalui jalur Working Holiday Visa (Subclass 462) tanpa memerlukan sponsor perusahaan, sekaligus mempersiapkan studi lanjut jenjang Magister (S2) Agribusiness Management di Selandia Baru untuk menghubungkan sistem mutu lantai produksi dengan rantai pasok susu internasional.',
    mandateTitle: 'Mandat Operasional',
    profileKicker: 'PROFIL OPERASIONAL',
    currentRoles: 'Peran Saat Ini',
    foundation: 'Fondasi Akademik & Teknis',
    base: 'Basis Produksi & Distribusi',
    baseHub: 'Tasikmalaya · Pusat Produksi',
    baseDetail: 'Memasok Bogor, Lampung, dan Sukabumi melalui transit rantai dingin',
    coreCerts: 'Sertifikasi Inti',
    moreCerts: 'kredensial lainnya',
    academicKicker: 'FONDASI AKADEMIK',
    academicTitle: 'Dari mana cara berpikir sistem bermula',
    academicDesc:
      'Pendidikan formal di teknologi rekayasa komputer, diterapkan pada masalah produksi dan bukan hanya ditinggalkan di ruang kelas.',
    coursework: 'MATA KULIAH RELEVAN',
    pillarsKicker: 'DISIPLIN INTI',
    pillarsTitle: '4 Pilar Operasional',
    pillarsDescLead: 'Bagaimana kami menjaga',
    pillarsDescAccent: 'tingkat reject 0,35%',
    pillarsDescRest: 'dan nol kerugian curd selama transit di puluhan batch.',
    linkExperience: 'Jelajahi Pengalaman & Linimasa Karier',
    linkContact: 'Diskusikan Peran Operasional',
  },
};

export default function AboutPage() {
  const { lang } = useLanguage();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;
  const edu = data.education[0];
  const currentRoles = data.experience.slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">

      {/* 1. Page Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
          <UserCheck className="w-3.5 h-3.5" />
          <span>{t.kicker}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827] leading-tight">
          {t.titleLead} <span className="text-[#164E3A]">{t.titleAccent}</span>
        </h1>
        <p className="text-lg text-[#4B5563] leading-relaxed">
          {t.intro}
        </p>
      </div>

      {/* 2. Deep Bio Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Column: Narrative */}
        <div className="lg:col-span-7 space-y-6 text-base text-[#4B5563] leading-relaxed">
          <div className="card-surface p-8 rounded-2xl space-y-5">
            <h2 className="text-2xl font-bold text-[#111827]">
              {t.narrativeTitle}
            </h2>
            {t.narrative.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <p className="border-l-2 border-[#164E3A]/30 pl-4 text-[#164E3A] font-medium">
              {t.anzParagraph}
            </p>
          </div>

          {/* Core Philosophy Callout */}
          <div className="p-7 rounded-2xl bg-[#164E3A]/5 border border-[#164E3A]/20">
            <h3 className="text-lg font-bold text-[#164E3A] mb-2 flex items-center gap-2">
              <Compass className="w-5 h-5 text-[#164E3A]" />
              {t.mandateTitle}
            </h3>
            <p className="text-sm text-[#111827] font-medium leading-relaxed">
              &ldquo;{data.profile.quote}&rdquo;
            </p>
          </div>
        </div>

        {/* Right Column: Plant & Education Snapshot Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-midnight p-7 rounded-2xl text-white space-y-5">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold block">
              {t.profileKicker}
            </span>

            <div className="space-y-4 text-sm">
              <div className="pb-3 border-b border-white/10">
                <span className="text-xs text-gray-400 block">{t.currentRoles}</span>
                {currentRoles.map((role, index) => (
                  <div key={role.role} className={index > 0 ? 'pt-2' : ''}>
                    <span className="font-semibold text-white text-base">
                      {role.role}
                    </span>
                    <span className="text-xs text-gray-300 block">
                      {role.company} · Tasikmalaya
                    </span>
                  </div>
                ))}
              </div>

              <div className="pb-3 border-b border-white/10">
                <span className="text-xs text-gray-400 block">{t.foundation}</span>
                <span className="font-semibold text-white">
                  {edu.institution}
                </span>
                <span className="text-xs text-gray-300 block">
                  {edu.degree}, {edu.field}
                </span>
              </div>

              <div className="pb-3 border-b border-white/10">
                <span className="text-xs text-gray-400 block">{t.base}</span>
                <span className="font-semibold text-white">
                  {t.baseHub}
                </span>
                <span className="text-xs text-gray-300 block">
                  {t.baseDetail}
                </span>
              </div>

              <div>
                <span className="text-xs text-gray-400 block">{t.coreCerts}</span>
                <div className="flex flex-col gap-1.5 pt-1 text-xs text-emerald-300">
                  {data.certifications.slice(0, 2).map((cert) => (
                    <span key={cert.title}>• {cert.title} ({cert.validity})</span>
                  ))}
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-1 text-emerald-400/80 hover:text-emerald-300 transition-colors pt-0.5"
                  >
                    <span>+{data.certifications.length - 2} {t.moreCerts}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Academic Foundation */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
            {t.academicKicker}
          </span>
          <h2 className="text-3xl font-extrabold text-[#111827] mt-1">
            {t.academicTitle}
          </h2>
          <p className="text-sm text-[#4B5563] mt-2 max-w-2xl">
            {t.academicDesc}
          </p>
        </div>

        <div className="card-surface p-7 rounded-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#164E3A] text-white flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5 text-emerald-200" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#111827]">{edu.institution}</h3>
                <p className="text-sm text-[#4B5563] mt-0.5">
                  {edu.degree} · {edu.field}
                </p>
              </div>
            </div>
            <div className="sm:text-right text-xs text-[#6B7280] space-y-1">
              <p className="font-mono font-semibold text-[#164E3A]">{edu.period}</p>
              <p>{edu.location}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <span className="text-[10px] font-mono uppercase font-bold text-[#164E3A] tracking-wider block mb-2">
              {t.coursework}
            </span>
            <div className="flex flex-wrap gap-2">
              {edu.focus.map((topic) => (
                <span
                  key={topic}
                  className="px-2.5 py-1 rounded-md bg-[#164E3A]/5 border border-[#164E3A]/15 text-[11px] font-medium text-[#164E3A]"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. Detailed Managerial Principles Breakdown */}
      <div className="space-y-8">
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
            {t.pillarsKicker}
          </span>
          <h2 className="text-3xl font-extrabold text-[#111827] mt-1">
            {t.pillarsTitle}
          </h2>
          <p className="text-sm text-[#4B5563] mt-2 max-w-2xl">
            {t.pillarsDescLead}{' '}
            <span className="font-semibold text-[#111827]">{t.pillarsDescAccent}</span>{' '}
            {t.pillarsDescRest}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.managerialPrinciples.map((principle) => (
            <div
              key={principle.index}
              className="card-surface p-7 rounded-2xl space-y-3"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-[#164E3A] text-white flex items-center justify-center font-mono font-bold text-sm">
                  {principle.index}
                </span>
                <h3 className="text-xl font-bold text-[#111827]">
                  {principle.title}
                </h3>
              </div>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Navigation Links Footer */}
      <div className="pt-8 border-t border-[#111827]/10 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/experience"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#164E3A] hover:text-[#11382A]"
        >
          <span>{t.linkExperience}</span>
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
