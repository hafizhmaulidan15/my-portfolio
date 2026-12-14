'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from './LanguageProvider';
import { springSnappy } from '@/lib/motion';

const OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'id', label: 'ID' },
] as const;

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <div
      role="group"
      aria-label="Language / Bahasa"
      className={`inline-flex items-center gap-1 rounded-full border border-emerald-200/70 bg-white/80 p-1 text-[10px] font-mono font-bold text-gray-500 ${className}`}
    >
      {OPTIONS.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            className={`relative rounded-full px-2 py-0.5 transition-colors ${
              active ? 'text-white' : 'text-gray-500 hover:text-[#164E3A]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                className="absolute inset-0 rounded-full bg-[#164E3A]"
                transition={reduceMotion ? { duration: 0 } : springSnappy}
              />
            )}
            <span className="relative z-10">{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
