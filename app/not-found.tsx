'use client';

import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { useLanguage } from '@/components/LanguageProvider';

const COPY = {
  en: {
    eyebrow: '404 · OFF THE ROUTE',
    title: 'This page is not here.',
    body: 'The link may be old, or the page may have moved. Here are a few useful places to continue.',
    home: 'Back to home',
    experience: 'Career experience',
    contact: 'Contact',
    paths: 'TRY ONE OF THESE',
  },
  id: {
    eyebrow: '404 · DI LUAR JALUR',
    title: 'Halaman ini tidak ada.',
    body: 'Tautan mungkin sudah lama, atau halamannya berpindah. Berikut beberapa tempat yang bisa diakses untuk melanjutkan.',
    home: 'Kembali ke beranda',
    experience: 'Pengalaman karier',
    contact: 'Kontak',
    paths: 'COBA SALAH SATU INI',
  },
};

export default function NotFound() {
  const { lang } = useLanguage();
  const t = COPY[lang];

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 py-24 sm:px-6">
      <div className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-200/80 bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#164E3A]">
        <Compass className="h-3.5 w-3.5" />
        <span>{t.eyebrow}</span>
      </div>

      <p className="mt-6 font-mono text-[7rem] font-extrabold leading-[0.8] tracking-tight text-[#164E3A]/20 sm:text-[9rem]">
        404
      </p>
      <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
        {t.title}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-[#4B5563]">{t.body}</p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-[#164E3A] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#11382A] hover:shadow-md"
        >
          <ArrowLeft className="h-4 w-4" />
          {t.home}
        </Link>
        <Link
          href="/experience"
          className="inline-flex items-center gap-2 rounded-xl border border-[#111827]/10 bg-white px-5 py-3 text-sm font-semibold text-[#111827] shadow-sm transition-all hover:bg-gray-50"
        >
          {t.experience}
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-xl border border-[#111827]/10 bg-white px-5 py-3 text-sm font-semibold text-[#111827] shadow-sm transition-all hover:bg-gray-50"
        >
          {t.contact}
        </Link>
      </div>

      <div className="mt-12 border-t border-[#111827]/10 pt-6">
        <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#6B7280]">{t.paths}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { href: '/', label: 'Home' },
            { href: '/experience', label: 'Experience' },
            { href: '/skills', label: 'Skills' },
            { href: '/impact', label: 'Impact' },
            { href: '/achievements', label: 'Achievements' },
            { href: '/contact', label: 'Contact' },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full border border-[#111827]/10 bg-white px-3 py-1.5 text-xs font-medium text-[#4B5563] transition-colors hover:border-[#164E3A]/30 hover:text-[#164E3A]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12 flex items-center gap-2 text-sm text-[#6B7280]">
        <Compass className="h-4 w-4 text-[#164E3A]" />
        <span>Tasikmalaya, Indonesia</span>
      </div>
    </div>
  );
}
