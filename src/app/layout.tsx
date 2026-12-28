import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Toaster } from '@/components/ui/toaster';
import { ContentProvider } from '@/lib/content-store';
import { AdminProvider } from '@/lib/admin-store';
import { PlatformTracker } from '@/components/tracking/PlatformTracker';
import { fetchServerCmsContent, getFirstContentImage, getRawArticleImage, isRawPhotoUrl } from '@/lib/server-cms';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await fetchServerCmsContent();
  const hasImage = Boolean(
    getFirstContentImage(cms) ||
      cms?.slideshows.some((s) => isRawPhotoUrl(s.imageUrl, s.mediaType)) ||
      cms?.news.some((n) => getRawArticleImage(n)) ||
      cms?.gallery.some((g) => isRawPhotoUrl(g.imageUrl, g.mediaType))
  );
  const shareImage = hasImage ? 'https://asserwa.com/api/og-image/__site__' : undefined;
  const title = 'ASSERWA | Forum of Sewage Emptiers in Rwanda';
  const description = 'Promoting hygiene, sanitation, and environmental protection in Rwanda.';

  return {
    metadataBase: new URL('https://asserwa.com'),
    title,
    description,
    icons: {
      icon: [
        { url: '/favicon.ico', type: 'image/x-icon' },
        { url: '/logo.png', type: 'image/png' }
      ],
      shortcut: '/favicon.ico',
      apple: '/logo.png',
    },
    openGraph: {
      title,
      description,
      siteName: 'ASSERWA',
      type: 'website',
      ...(shareImage
        ? {
            images: [
              {
                url: shareImage,
                secureUrl: shareImage,
                width: 1200,
                height: 630,
                alt: title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: shareImage ? 'summary_large_image' : 'summary',
      title,
      description,
      ...(shareImage ? { images: [shareImage] } : {}),
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Lato:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased flex flex-col min-h-screen bg-slate-50/50 text-slate-900">
        <PlatformTracker />
        <AdminProvider>
          <ContentProvider>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
            <Toaster />
          </ContentProvider>
        </AdminProvider>
      </body>
    </html>
  );
}
