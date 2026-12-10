'use client';

import { useLanguage } from './LanguageProvider';

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / Bahasa"
      className={`inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-white/80 px-2 py-1 text-[10px] font-mono font-bold text-gray-500 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`rounded-full px-1.5 py-0.5 transition-colors ${
          lang === 'en'
            ? 'bg-[#164E3A] text-white'
            : 'hover:text-[#164E3A]'
        }`}
      >
        EN
      </button>
      <span className="text-gray-300" aria-hidden="true">|</span>
      <button
        type="button"
        onClick={() => setLang('id')}
        aria-pressed={lang === 'id'}
        className={`rounded-full px-1.5 py-0.5 transition-colors ${
          lang === 'id'
            ? 'bg-[#164E3A] text-white'
            : 'hover:text-[#164E3A]'
        }`}
      >
        ID
      </button>
    </div>
  );
}
