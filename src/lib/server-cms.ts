import { cache } from 'react';
import type { NewsItem, SlideshowItem, GalleryItem } from './content-store';

const FIRESTORE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'studio-5758307495-584da';
const CMS_REST_URL = `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents/cms/main_content`;

type FirestoreValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  nullValue?: null;
  arrayValue?: { values?: FirestoreValue[] };
  mapValue?: { fields?: Record<string, FirestoreValue> };
};

function decodeFirestoreValue(val?: FirestoreValue): unknown {
  if (!val) return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return val.doubleValue;
  if ('booleanValue' in val) return val.booleanValue;
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return (val.arrayValue?.values || []).map(decodeFirestoreValue);
  }
  if ('mapValue' in val) {
    const out: Record<string, unknown> = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

export type ServerCmsData = {
  news: NewsItem[];
  slideshows: SlideshowItem[];
  gallery: GalleryItem[];
};

export const fetchServerCmsContent = cache(async (): Promise<ServerCmsData | null> => {
  try {
    const res = await fetch(CMS_REST_URL, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { fields?: Record<string, FirestoreValue> };
    if (!json.fields) return null;

    const decoded = decodeFirestoreValue({ mapValue: { fields: json.fields } }) as Partial<ServerCmsData>;
    return {
      news: Array.isArray(decoded.news) ? decoded.news : [],
      slideshows: Array.isArray(decoded.slideshows) ? decoded.slideshows : [],
      gallery: Array.isArray(decoded.gallery) ? decoded.gallery : [],
    };
  } catch {
    return null;
  }
});

/**
 * Resolves a photo URL for og:image / twitter:image:
 * - Direct https:// CDN URLs (e.g., Firebase Storage) are returned directly for instant crawler fetching.
 * - Relative /... paths are prefixed with https://asserwa.com.
 * - Inline data:image/... URIs are routed through /api/og-image/[id].
 */
export function resolveOgImageUrl(rawUrl: string | undefined, fallbackId: string): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('data:image/')) {
    return `https://asserwa.com/api/og-image/${encodeURIComponent(fallbackId)}`;
  }
  if (trimmed.startsWith('/')) {
    return `https://asserwa.com${trimmed}`;
  }
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  return undefined;
}

export function isRawPhotoUrl(url?: string, mediaType?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (mediaType === 'video' || trimmed.startsWith('data:video') || /\.(mp4|webm|ogg)(\?|$)/i.test(trimmed)) return false;
  if (/\/logo\.png$/i.test(trimmed) || trimmed === 'logo.png') return false;
  return (
    trimmed.startsWith('data:image/') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('/')
  );
}

/**
 * Returns the first photo URL (including data:image/ base64) inside an article:
 * 1) Cover image if it is a photo
 * 2) First photo in mediaGallery
 */
export function getRawArticleImage(article?: NewsItem | null): string | undefined {
  if (!article) return undefined;
  if (isRawPhotoUrl(article.imageUrl, article.mediaType)) {
    return article.imageUrl.trim();
  }
  for (const item of article.mediaGallery || []) {
    if (isRawPhotoUrl(item.url, item.mediaType)) {
      return item.url.trim();
    }
  }
  return undefined;
}

export function isShareableImageUrl(url?: string, mediaType?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Social media crawlers cannot read data: URIs or video files for og:image
  if (trimmed.startsWith('data:')) return false;
  if (mediaType === 'video' || /\.(mp4|webm|ogg)(\?|$)/i.test(trimmed)) return false;
  // Skip the ASSERWA logo so shared content uses real photos
  if (/\/logo\.png$/i.test(trimmed) || trimmed === 'logo.png') return false;
  return trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/');
}

/**
 * Returns the first shareable photo URL inside an article:
 * 1) Cover image if it is a valid photo
 * 2) First photo in mediaGallery
 */
export function getFirstArticleImage(article?: NewsItem | null): string | undefined {
  if (!article) return undefined;
  if (isShareableImageUrl(article.imageUrl, article.mediaType)) {
    return article.imageUrl.trim();
  }
  for (const item of article.mediaGallery || []) {
    if (isShareableImageUrl(item.url, item.mediaType)) {
      return item.url.trim();
    }
  }
  return undefined;
}

/**
 * Returns the first shareable photo URL across the site's CMS content
 * (slideshows -> news -> gallery), never falling back to the logo.
 */
export function getFirstContentImage(cms?: ServerCmsData | null): string | undefined {
  if (!cms) return undefined;
  for (const slide of cms.slideshows) {
    if (isShareableImageUrl(slide.imageUrl, slide.mediaType)) {
      return slide.imageUrl.trim();
    }
  }
  for (const item of cms.news) {
    const img = getFirstArticleImage(item);
    if (img) return img;
  }
  for (const gal of cms.gallery) {
    if (isShareableImageUrl(gal.imageUrl, gal.mediaType)) {
      return gal.imageUrl.trim();
    }
  }
  return undefined;
}
