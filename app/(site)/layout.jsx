import './site.css';
import SiteHeader from '@/components/SiteHeader';
import ThemeSync from '@/components/ThemeSync';
import { SITE } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Ardanarx', template: '%s — Ardanarx' },
  description: SITE.description,
  icons: {
    icon: [{ url: '/assets/favicon.png', type: 'image/png' }],
    apple: [{ url: '/assets/favicon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    siteName: SITE.name,
    type: 'website',
    title: 'Ardanarx',
    description: SITE.description,
  },
};

// Mencegah "flash" tema: jalan sebelum halaman digambar.
const themeScript = `(function(){try{document.documentElement.classList.toggle('dark-mode',window.matchMedia('(prefers-color-scheme: dark)').matches)}catch(e){}})();`;

export default function SiteLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        <SiteHeader />
        {children}
        <ThemeSync />
      </body>
    </html>
  );
}
