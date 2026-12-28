import type { Metadata } from 'next';
import { fetchServerCmsContent, getRawArticleImage, getFirstContentImage } from '@/lib/server-cms';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await fetchServerCmsContent();
  const firstNews = cms?.news.find((item) => Boolean(getRawArticleImage(item)));
  const ogImageUrl = firstNews
    ? `https://asserwa.com/api/og-image/${encodeURIComponent(firstNews.id)}`
    : getFirstContentImage(cms)
      ? 'https://asserwa.com/api/og-image/__site__'
      : undefined;

  const title = 'Advocacy & News | ASSERWA';
  const description =
    'Stay informed on institutional engagements, professional standards, regulatory updates, and community initiatives from ASSERWA.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: 'ASSERWA',
      type: 'website',
      url: 'https://asserwa.com/news',
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                secureUrl: ogImageUrl,
                width: 1200,
                height: 630,
                alt: title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: ogImageUrl ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
