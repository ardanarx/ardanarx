/** @type {import('next').NextConfig} */

// URL lama (situs HTML statis) -> URL baru, supaya link lama / hasil Google tidak rusak.
const staticPages = [
  ['/index.html', '/'],
  ['/about/index.html', '/about'],
  ['/contact/index.html', '/contact'],
  ['/support/index.html', '/support'],
  ['/notes/index.html', '/notes'],
  ['/project/index.html', '/project'],
  ['/admin/index.html', '/admin'],
  // Halaman personal sekarang menjadi beranda.
  ['/personal', '/'],
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  async redirects() {
    return [
      ...staticPages.map(([source, destination]) => ({ source, destination, permanent: true })),
      // /notes/article.html?slug=abc -> /notes/abc
      {
        source: '/notes/article.html',
        has: [{ type: 'query', key: 'slug', value: '(?<slug>.+)' }],
        destination: '/notes/:slug',
        permanent: true,
      },
      { source: '/notes/article.html', destination: '/notes', permanent: false },
      // /project/article.html?slug=abc -> /project/abc
      {
        source: '/project/article.html',
        has: [{ type: 'query', key: 'slug', value: '(?<slug>.+)' }],
        destination: '/project/:slug',
        permanent: true,
      },
      { source: '/project/article.html', destination: '/project', permanent: false },
    ];
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

export default nextConfig;
