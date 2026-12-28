import type { Metadata } from 'next';
import { fetchServerCmsContent, isShareableImageUrl, getFirstContentImage } from '@/lib/server-cms';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await fetchServerCmsContent();
  const firstGalleryImage =
    cms?.gallery.find((g) => isShareableImageUrl(g.imageUrl, g.mediaType))?.imageUrl?.trim() ||
    getFirstContentImage(cms);

  const title = 'Sanitation Impact Gallery | ASSERWA';
  const description =
    'Photos and field updates showcasing sanitation standards, safety compliance, and community initiatives by ASSERWA.';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      url: 'https://asserwa.com/gallery',
      ...(firstGalleryImage ? { images: [{ url: firstGalleryImage, alt: title }] } : {}),
    },
    twitter: {
      card: firstGalleryImage ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(firstGalleryImage ? { images: [firstGalleryImage] } : {}),
    },
  };
}

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
