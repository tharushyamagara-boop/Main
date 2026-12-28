import type { Metadata } from 'next';
import { fetchServerCmsContent, getFirstArticleImage, getFirstContentImage } from '@/lib/server-cms';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await fetchServerCmsContent();
  const firstNewsImage =
    cms?.news.map((item) => getFirstArticleImage(item)).find(Boolean) ||
    getFirstContentImage(cms);

  const title = 'Advocacy & News | ASSERWA';
  const description =
    'Stay informed on institutional engagements, professional standards, regulatory updates, and community initiatives from ASSERWA.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: 'https://asserwa.com/news',
      ...(firstNewsImage ? { images: [{ url: firstNewsImage, alt: title }] } : {}),
    },
    twitter: {
      card: firstNewsImage ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(firstNewsImage ? { images: [firstNewsImage] } : {}),
    },
  };
}

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
