import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact | Muhammad Hafizh Maulidan',
  description: 'Contact for dairy manufacturing leadership, plant setup, and operations consulting roles. Based in Tasikmalaya, West Java.',
  path: '/contact',
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
