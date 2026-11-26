import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Impact & QC Case Files | Muhammad Hafizh Maulidan',
  description: 'Verified production and quality outcomes: 52.4K litres logged, 0.35% reject rate, and closed QC case files from a live dairy plant.',
  path: '/impact',
});

export default function ImpactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
