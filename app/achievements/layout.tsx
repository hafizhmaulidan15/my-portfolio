import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Achievements | Muhammad Hafizh Maulidan',
  description:
    'Documented operational wins, production records, standardized SOP architectures, and CIP-driven quality outcomes.',
  path: '/achievements',
});

export default function AchievementsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
