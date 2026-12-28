import type { Metadata } from 'next';
import { fetchServerCmsContent, isRawPhotoUrl, getFirstContentImage } from '@/lib/server-cms';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await fetchServerCmsContent();
  const hasGalleryImage =
    cms?.gallery.some((g) => isRawPhotoUrl(g.imageUrl, g.mediaType)) ||
    Boolean(getFirstContentImage(cms));

  const ogImageUrl = hasGalleryImage
    ? 'https://asserwa.com/api/og-image/__site__'
    : undefined;

  const title = 'Sanitation Impact Gallery | ASSERWA';
  const description =
    'Photos and field updates showcasing sanitation standards, safety compliance, and community initiatives by ASSERWA.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      siteName: 'ASSERWA',
      type: 'website',
      url: 'https://asserwa.com/gallery',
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

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
