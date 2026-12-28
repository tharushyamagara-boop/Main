import type { Metadata } from 'next';
import ArticleDetailClient from './ArticleDetailClient';
import {
  fetchServerCmsContent,
  getRawArticleImage,
  getFirstContentImage,
} from '@/lib/server-cms';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const cms = await fetchServerCmsContent();

  const article =
    cms?.news.find((item) => item.id === id) ||
    cms?.news.find((item) => item.id === decodedId);

  const title = article?.title
    ? `${article.title} | ASSERWA`
    : 'Advocacy & News | ASSERWA';
  const description =
    article?.excerpt ||
    'Official advocacy update and news from ASSERWA — Forum of Sewage Emptiers in Rwanda.';

  const hasImage = Boolean(getRawArticleImage(article) || getFirstContentImage(cms));
  const ogImageUrl = hasImage
    ? `https://asserwa.com/api/og-image/${encodeURIComponent(id)}`
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: 'ASSERWA',
      type: 'article',
      url: `https://asserwa.com/news/${encodeURIComponent(id)}`,
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                secureUrl: ogImageUrl,
                width: 1200,
                height: 630,
                alt: article?.title || 'ASSERWA Advocacy & News',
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

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const decodedId = decodeURIComponent(id);
  const cms = await fetchServerCmsContent();

  const initialArticle =
    cms?.news.find((item) => item.id === id) ||
    cms?.news.find((item) => item.id === decodedId);

  const initialRelated = (cms?.news || [])
    .filter((item) => item.id !== initialArticle?.id)
    .slice(0, 3);

  return (
    <ArticleDetailClient
      initialArticle={initialArticle}
      initialRelated={initialRelated}
    />
  );
}
