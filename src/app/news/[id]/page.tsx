import ArticleDetailClient from './ArticleDetailClient';
import { fetchServerCmsContent } from '@/lib/server-cms';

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
