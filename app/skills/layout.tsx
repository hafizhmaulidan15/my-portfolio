import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Skills & Systems | Muhammad Hafizh Maulidan',
  description: 'Dairy operations, SOP architecture, cold chain, IoT, data analytics, and web systems applied on the manufacturing floor.',
  path: '/skills',
});

export default function SkillsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
