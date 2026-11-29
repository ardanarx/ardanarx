import './admin.css';

export const metadata = {
  icons: { icon: [{ url: '/assets/favicon.png', type: 'image/png' }] },
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#ffffff' };

/* Root layout terpisah dari situs publik: CSS admin tidak bercampur dengan CSS situs. */
export default function AdminLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
