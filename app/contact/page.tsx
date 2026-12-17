'use client';

import { useState } from 'react';
import { Mail, Linkedin, MapPin, Send, CheckCircle2, ChevronDown, MessageSquare, Clock } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PORTFOLIO_DATA } from '@/lib/data';
import { PORTFOLIO_DATA_ID } from '@/lib/data-id';
import { useLanguage } from '@/components/LanguageProvider';

const COPY = {
  en: {
    kicker: 'OPEN FOR ROLES & CONSULTING',
    titleLead: 'Ready for',
    titleAccent: 'real work.',
    intro:
      "I run operations on the floor: CIP sanitation, raw milk QC, cheese vat processing, and cold chain reliability. Open to hands-on dairy production, quality control, and farm operations in regional Australia (Subclass 462 WHV, no sponsorship required). Also open to agribusiness/dairy roles in New Zealand (Master's Agribusiness Management pathway).",
    formTitle: 'Send an Inquiry',
    nameLabel: 'Your Name *',
    namePlaceholder: 'e.g. Sarah Jenkins',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'sarah@dairycompany.com.au',
    subjectLabel: 'Subject / Nature of Engagement',
    subjectPlaceholder: 'e.g. Dairy Process Worker / QC Role / Agribusiness Inquiry',
    messageLabel: 'Message *',
    messagePlaceholder: 'Briefly describe your line, unit capacity, or leadership opportunity...',
    submit: 'Submit Operational Inquiry',
    successTitle: 'Email draft opened',
    successTextLead: 'Your message to',
    successTextTail: 'should be open in your email app. Nothing is sent until you press send there.',
    reopen: 'Reopen email draft',
    writeAnother: 'Write another message',
    defaultSubject: 'Portfolio inquiry from',
    bodyName: 'Name',
    bodyEmail: 'Email',
    channels: 'DIRECT CHANNELS',
    email: 'Email',
    linkedin: 'LinkedIn',
    location: 'Location Base',
    locationValue: 'Tasikmalaya / Bogor, Indonesia',
    responseTime: 'Typical Response Time: Within 24 hours',
    faqKicker: 'COMMON QUESTIONS',
    faqTitle: 'Frequently Asked Questions',
    faqDesc: 'Quick insights into management approach, trials, and consulting availability.',
  },
  id: {
    kicker: 'TERBUKA UNTUK PERAN & KONSULTASI',
    titleLead: 'Siap untuk',
    titleAccent: 'kerja nyata.',
    intro:
      'Saya terbiasa memegang langsung operasional di lantai produksi: sanitasi CIP, pengujian QC susu mentah, pengolahan keju, hingga keandalan rantai dingin. Terbuka untuk peran produksi susu, quality control, dan operasional peternakan di Australia regional (WHV Subclass 462, tanpa sponsor). Juga terbuka untuk peran agribisnis/susu di Selandia Baru (jalur Master Agribusiness Management).',
    formTitle: 'Kirim Inkuiri',
    nameLabel: 'Nama Anda *',
    namePlaceholder: 'cth. Budi Santoso',
    emailLabel: 'Alamat Email *',
    emailPlaceholder: 'budi@perusahaansusu.co.id',
    subjectLabel: 'Subjek / Jenis Keterlibatan',
    subjectPlaceholder: 'cth. Peluang Kerja Produksi / Konsultasi Pabrik Susu',
    messageLabel: 'Pesan *',
    messagePlaceholder: 'Jelaskan secara singkat lini produksi, kapasitas unit, atau peluang kepemimpinan Anda...',
    submit: 'Kirim Inkuiri Operasional',
    successTitle: 'Draf email terbuka',
    successTextLead: 'Pesan Anda kepada',
    successTextTail: 'seharusnya terbuka di aplikasi email Anda. Tidak ada yang terkirim sampai Anda menekan kirim di sana.',
    reopen: 'Buka kembali draf email',
    writeAnother: 'Tulis pesan lain',
    defaultSubject: 'Inkuiri portofolio dari',
    bodyName: 'Nama',
    bodyEmail: 'Email',
    channels: 'KANAL LANGSUNG',
    email: 'Email',
    linkedin: 'LinkedIn',
    location: 'Basis Lokasi',
    locationValue: 'Tasikmalaya / Bogor, Indonesia',
    responseTime: 'Waktu Respons Umum: Dalam 24 jam',
    faqKicker: 'PERTANYAAN UMUM',
    faqTitle: 'Pertanyaan yang Sering Diajukan',
    faqDesc: 'Wawasan singkat tentang pendekatan manajemen, uji coba, dan ketersediaan konsultasi.',
  },
};

export default function ContactPage() {
  const { lang } = useLanguage();
  const reduceMotion = useReducedMotion();
  const t = COPY[lang];
  const data = lang === 'en' ? PORTFOLIO_DATA : PORTFOLIO_DATA_ID;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [mailtoHref, setMailtoHref] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = formData.subject.trim() || `${t.defaultSubject} ${formData.name}`;
    const body = `${t.bodyName}: ${formData.name}\n${t.bodyEmail}: ${formData.email}\n\n${formData.message}`;
    const href = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setMailtoHref(href);
    setSubmitted(true);
    window.location.href = href;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">

      {/* 1. Header */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-xs font-semibold text-[#164E3A]">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>{t.kicker}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
          {t.titleLead} <span className="text-[#164E3A]">{t.titleAccent}</span>
        </h1>
        <p className="text-lg text-[#4B5563] leading-relaxed">
          {t.intro}
        </p>
      </div>

      {/* 2. Contact Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

        {/* Left Column: Interactive Form */}
        <div className="lg:col-span-7 card-surface p-8 sm:p-10 rounded-3xl space-y-6 border border-gray-200">
          <h2 className="text-2xl font-bold text-[#111827]">
            {t.formTitle}
          </h2>

          <AnimatePresence mode="wait" initial={false}>
            {submitted ? (
              <motion.div
                key="success"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0, transition: { duration: 0.1 } } : { opacity: 0, y: -6 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3"
              >
                <CheckCircle2 className="w-12 h-12 text-[#164E3A] mx-auto" />
                <h3 className="text-xl font-bold text-[#111827]">
                  {t.successTitle}
                </h3>
                <p className="text-sm text-[#4B5563] max-w-md mx-auto">
                  {t.successTextLead} <span className="font-semibold text-[#111827]">{data.profile.email}</span> {t.successTextTail}
                </p>
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#164E3A] bg-white border border-[#164E3A]/30 rounded-lg hover:bg-gray-50"
                >
                  <Send className="w-3.5 h-3.5" />
                  {t.reopen}
                </a>
                <div>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setMailtoHref('');
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="mt-2 px-4 py-2 text-xs font-semibold text-gray-600 hover:text-[#164E3A]"
                  >
                    {t.writeAnother}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0, transition: { duration: 0.1 } } : { opacity: 0, y: -6 }}
                transition={reduceMotion ? { duration: 0 } : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold uppercase text-gray-700 block mb-1.5">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={t.namePlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-[#FAF8F5] text-sm text-[#111827] focus:border-[#164E3A] focus:ring-1 focus:ring-[#164E3A] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase text-gray-700 block mb-1.5">
                    {t.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder={t.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-[#FAF8F5] text-sm text-[#111827] focus:border-[#164E3A] focus:ring-1 focus:ring-[#164E3A] outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-gray-700 block mb-1.5">
                  {t.subjectLabel}
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder={t.subjectPlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-[#FAF8F5] text-sm text-[#111827] focus:border-[#164E3A] focus:ring-1 focus:ring-[#164E3A] outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold uppercase text-gray-700 block mb-1.5">
                  {t.messageLabel}
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t.messagePlaceholder}
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-[#FAF8F5] text-sm text-[#111827] focus:border-[#164E3A] focus:ring-1 focus:ring-[#164E3A] outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#164E3A] rounded-xl hover:bg-[#11382A] transition-all shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>{t.submit}</span>
              </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column: Direct Channels & Operational Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="card-midnight p-7 rounded-3xl text-white space-y-6">
            <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-semibold block">
              {t.channels}
            </span>

            <div className="space-y-4">
              <a
                href={`mailto:${data.profile.email}`}
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-mono text-gray-400 block">{t.email}</span>
                  <span className="text-sm font-semibold text-white break-all">
                    {data.profile.email}
                  </span>
                </div>
              </a>

              <a
                href={data.profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase font-mono text-gray-400 block">{t.linkedin}</span>
                  <span className="text-sm font-semibold text-white break-all">
                    {data.profile.linkedinHandle}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono text-gray-400 block">{t.location}</span>
                  <span className="text-sm font-semibold text-white">
                    {t.locationValue}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-xs text-gray-300">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>{t.responseTime}</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Operational FAQs Accordion */}
      <div className="space-y-6 pt-6">
        <div className="border-b border-[#111827]/10 pb-4">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#164E3A]">
            {t.faqKicker}
          </span>
          <h2 className="text-2xl font-bold text-[#111827] mt-1">
            {t.faqTitle}
          </h2>
          <p className="text-sm text-[#4B5563]">
            {t.faqDesc}
          </p>
        </div>

        <div className="space-y-3 max-w-4xl">
          {data.faqs.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div
                key={idx}
                className="card-surface rounded-2xl border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-bold text-[#111827] hover:text-[#164E3A] transition-colors"
                >
                  <span className="text-base">{faq.q}</span>
                  <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={reduceMotion ? { duration: 0 } : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="shrink-0"
                  >
                    <ChevronDown className={`w-5 h-5 ${open ? 'text-[#164E3A]' : 'text-gray-400'}`} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      key="content"
                      initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={reduceMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={reduceMotion ? { opacity: 0, transition: { duration: 0.1 } } : { height: 0, opacity: 0 }}
                      transition={reduceMotion ? { duration: 0 } : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm text-[#4B5563] leading-relaxed border-t border-gray-100">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
