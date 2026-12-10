import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About | Muhammad Hafizh Maulidan',
  description:
    'Leadership philosophy, operational background, ANZ dairy pathway, and dairy manufacturing across Rumah Susu Indonesia and Mitrayasa Dairy Natural.',
  path: '/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
