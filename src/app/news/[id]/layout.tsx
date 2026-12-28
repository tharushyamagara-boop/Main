import type { Metadata } from 'next';
import {
  fetchServerCmsContent,
  getFirstArticleImage,
  getFirstContentImage,
} from '@/lib/server-cms';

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

  const image =
    getFirstArticleImage(article) || getFirstContentImage(cms);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      url: `https://asserwa.com/news/${encodeURIComponent(id)}`,
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: article?.title || 'ASSERWA Advocacy & News',
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
