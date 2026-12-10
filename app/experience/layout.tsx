import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Experience | Muhammad Hafizh Maulidan',
  description:
    'Career journey, dairy plant leadership, CIP sanitation, raw milk quality analytics, IoT deployments, and leadership decision journal.',
  path: '/experience',
});

export default function ExperienceLayout({ children }: { children: React.ReactNode }) {
  return children;
}
