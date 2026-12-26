import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DevErrorGuard from '@/components/DevErrorGuard';
import { LanguageProvider } from '@/components/LanguageProvider';
import { RegionProvider } from '@/components/RegionProvider';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  keywords: [
    'dairy manufacturing',
    'quality control',
    'CIP sanitation',
    'agribusiness management',
    'Australia WHV 462',
    'New Zealand dairy',
    'cold chain',
    'cheese production',
    'raw milk testing',
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  title: 'Muhammad Hafizh Maulidan | Dairy Manufacturing & Quality Operations',
  description:
    'Dairy manufacturing operations at Rumah Susu Indonesia and Mitrayasa Dairy Natural. Production leadership, raw milk reception testing, predictive quality models, and cold chain quality.',
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: SITE_NAME }],
    title: 'Muhammad Hafizh Maulidan | Dairy Manufacturing & Quality Operations',
    description:
      'Dairy manufacturing operations at a single Tasikmalaya plant, across two employers. Production leadership, raw milk reception testing, SOP enforcement, and cold chain quality.',
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
    title: 'Muhammad Hafizh Maulidan | Dairy Manufacturing & Quality Operations',
    description:
      'Dairy manufacturing at a single Tasikmalaya plant, across two employers. Production leadership, raw milk quality control, and predictive quality models.',
  },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE_NAME,
  url: SITE_URL,
  jobTitle: 'Head of Unit Production & Operations',
  description:
    'Dairy manufacturing and quality operations leader. Head of Unit Production & Operations at Rumah Susu Indonesia; Production Assistant and Machine Learning & Data Engineer at Mitrayasa Dairy Natural.',
  worksFor: [
    { '@type': 'Organization', name: 'Rumah Susu Indonesia' },
    { '@type': 'Organization', name: 'Mitrayasa Dairy Natural' },
  ],
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'IPB University' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Tasikmalaya',
    addressRegion: 'West Java',
    addressCountry: 'ID',
  },
  sameAs: [
    'https://www.linkedin.com/in/hafizhmaulidan/',
    'https://github.com/hafizh-maulidan15',
  ],
  knowsAbout: [
    'Dairy manufacturing',
    'Production planning',
    'Quality assurance',
    'Food safety',
    'Standard operating procedures',
    'Cold chain logistics',
    'Machine learning',
    'Data engineering',
    'CIP sanitation',
    'Raw milk quality control',
    'Agribusiness management',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE_NAME,
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${plusJakartaSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-cream-dot text-[#111827] min-h-screen flex flex-col antialiased selection:bg-[#164E3A] selection:text-white" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <LanguageProvider>
          <DevErrorGuard />
          <Navbar />
          <RegionProvider>
            <div className="flex-1">
              {children}
            </div>
          </RegionProvider>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
