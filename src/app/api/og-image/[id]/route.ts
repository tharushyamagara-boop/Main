import { NextResponse } from 'next/server';
import {
  fetchServerCmsContent,
  getRawArticleImage,
  getFirstContentImage,
  isRawPhotoUrl,
} from '@/lib/server-cms';

export const dynamic = 'force-dynamic';

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const decodedId = decodeURIComponent(id);
  const cms = await fetchServerCmsContent();

  let targetUrl: string | undefined;

  if (decodedId === '__site__') {
    targetUrl =
      getFirstContentImage(cms) ||
      cms?.slideshows.map((s) => (isRawPhotoUrl(s.imageUrl, s.mediaType) ? s.imageUrl.trim() : undefined)).find(Boolean) ||
      cms?.news.map((n) => getRawArticleImage(n)).find(Boolean) ||
      cms?.gallery.map((g) => (isRawPhotoUrl(g.imageUrl, g.mediaType) ? g.imageUrl.trim() : undefined)).find(Boolean);
  } else {
    const article =
      cms?.news.find((item) => item.id === id) ||
      cms?.news.find((item) => item.id === decodedId);
    targetUrl = getRawArticleImage(article) || getFirstContentImage(cms);
  }

  if (!targetUrl) {
    return new NextResponse('No image found', { status: 404 });
  }

  // Handle inline base64 data:image/... URIs
  if (targetUrl.startsWith('data:image/')) {
    const match = targetUrl.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/);
    if (!match) {
      return new NextResponse('Invalid image data', { status: 400 });
    }
    const contentType = match[1];
    const buffer = Buffer.from(match[2], 'base64');
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(buffer.length),
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  }

  const origin = new URL(req.url).origin || 'https://asserwa.com';
  const absoluteUrl = targetUrl.startsWith('/')
    ? `${origin}${targetUrl}`
    : targetUrl;

  // Resize/compress remote photos via Next.js Image Optimizer so mobile WhatsApp/iMessage never drops large files (>300KB)
  const optimizedUrl = `${origin}/_next/image?url=${encodeURIComponent(absoluteUrl)}&w=828&q=75`;
  try {
    const optRes = await fetch(optimizedUrl, {
      headers: { Accept: 'image/jpeg,image/png;q=0.9,*/*;q=0.8' },
      cache: 'no-store',
    });
    if (optRes.ok) {
      const arrayBuf = await optRes.arrayBuffer();
      const contentType = optRes.headers.get('content-type') || 'image/jpeg';
      return new NextResponse(arrayBuf, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Content-Length': String(arrayBuf.byteLength),
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      });
    }
  } catch {
    // Fall through to raw upstream fetch
  }

  try {
    const upstream = await fetch(absoluteUrl, { cache: 'no-store' });
    if (!upstream.ok) {
      return NextResponse.redirect(absoluteUrl, 302);
    }
    const arrayBuf = await upstream.arrayBuffer();
    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    return new NextResponse(arrayBuf, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Length': String(arrayBuf.byteLength),
        'Cache-Control': 'public, max-age=3600, s-maxage=3600',
      },
    });
  } catch {
    return NextResponse.redirect(absoluteUrl, 302);
  }
}
