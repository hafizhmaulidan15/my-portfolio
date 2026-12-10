'use client';

import Link from 'next/link';
import { Factory, Mail, Linkedin, MapPin, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from './LanguageProvider';

const COPY = {
  en: {
    subtitle: 'Dairy Manufacturing · Production & Quality',
    description:
      'Production at a single Tasikmalaya dairy plant under two employers: heading the processing unit for Rumah Susu Indonesia and running floor operations plus raw milk reception testing for Mitrayasa Dairy Natural. SOPs, cold chain, and container-level quality control.',
    location: 'Tasikmalaya & Bogor, West Java, Indonesia',
    navHeading: 'Operations & Profile',
    links: [
      { href: '/', label: 'Home Overview' },
      { href: '/about', label: 'About & Principles' },
      { href: '/experience', label: 'Experience & Timeline' },
      { href: '/skills', label: 'Skills Matrix (Dairy & IoT)' },
      { href: '/impact', label: 'Live Production Impact' },
      { href: '/achievements', label: 'Achievements & Case Studies' },
    ],
    inquiryHeading: 'Direct Inquiry',
    inquiryText:
      'Available for full-time plant leadership, operations management, and dairy processing consultations.',
    badge: 'FAO Antibiotics · BNSP Certified',
    rights: 'Dairy Operations & Production Leader.',
    bottom: ['Rumah Susu Indonesia · Mitrayasa Dairy', 'IPB University', 'Computer Engineering Tech'],
  },
  id: {
    subtitle: 'Manufaktur Susu · Produksi & Kendali Mutu',
    description:
      'Produksi di satu pabrik susu Tasikmalaya di bawah dua perusahaan: memimpin unit pengolahan Rumah Susu Indonesia sekaligus menjalankan operasional lantai produksi dan uji penerimaan susu segar untuk Mitrayasa Dairy Natural. SOP, rantai dingin, dan kendali mutu tingkat kontainer.',
    location: 'Tasikmalaya & Bogor, Jawa Barat, Indonesia',
    navHeading: 'Operasional & Profil',
    links: [
      { href: '/', label: 'Ringkasan Beranda' },
      { href: '/about', label: 'Tentang & Prinsip' },
      { href: '/experience', label: 'Pengalaman & Linimasa' },
      { href: '/skills', label: 'Matriks Keahlian (Susu & IoT)' },
      { href: '/impact', label: 'Dampak Produksi Langsung' },
      { href: '/achievements', label: 'Pencapaian & Studi Kasus' },
    ],
    inquiryHeading: 'Inkuiri Langsung',
    inquiryText:
      'Tersedia untuk peran kepemimpinan pabrik penuh waktu, manajemen operasional, dan konsultasi pengolahan susu.',
    badge: 'Antibiotik FAO · Tersertifikasi BNSP',
    rights: 'Pemimpin Operasional & Produksi Susu.',
    bottom: ['Rumah Susu Indonesia · Mitrayasa Dairy', 'IPB University', 'Computer Engineering Tech'],
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { lang } = useLanguage();
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;
  const t = COPY[lang];

  return (
    <footer className="bg-[#FAF8F5] border-t border-[#111827]/10 pt-16 pb-12 mt-20 text-[#4B5563]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#111827]/10">

          {/* Col 1: Bio & Positioning */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#164E3A] flex items-center justify-center text-white">
                <Factory className="w-5 h-5 text-emerald-200" />
              </div>
              <div>
                <span className="text-base font-bold text-[#111827] block">
                  Muhammad Hafizh Maulidan
                </span>
                <span className="text-xs text-[#6B7280]">
                  {t.subtitle}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#4B5563] leading-relaxed max-w-md">
              {t.description}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#6B7280]">
              <MapPin className="w-3.5 h-3.5 text-[#164E3A]" />
              <span>{t.location}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
              {t.navHeading}
            </h4>
            <ul className="space-y-2 text-sm">
              {t.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[#164E3A] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Direct Connect & Verification */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
              {t.inquiryHeading}
            </h4>
            <p className="text-sm text-[#6B7280] leading-relaxed">
              {t.inquiryText}
            </p>

            <div className="flex flex-col space-y-2 pt-1">
              <a
                href={`mailto:${data.profile.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#111827] hover:text-[#164E3A] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#164E3A]" />
                <span>{data.profile.email}</span>
              </a>

              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#111827] hover:text-[#164E3A] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#164E3A]" />
                <span>{data.profile.linkedinHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-gray-400" />
              </a>
            </div>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200/60 text-xs font-medium text-[#164E3A]">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>{t.badge}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>
            © {currentYear} Muhammad Hafizh Maulidan · {t.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[#6B7280]">
            <span>{t.bottom[0]}</span>
            <span>·</span>
            <span>{t.bottom[1]}</span>
            <span>·</span>
            <span>{t.bottom[2]}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
