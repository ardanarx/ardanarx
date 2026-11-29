export const SITE = {
  name: 'Ardanarx',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://ardanarx.vercel.app',
  description:
    'Ardanarx — a personal space to share what I build, what I learn, and the experiences that shape my life.',
  // Di situs lama tertulis "mailto:@ardanarx@gmail.com" (ada "@" berlebih di depan).
  email: 'ardanarx@gmail.com',
  // Zona waktu untuk tampilan tanggal (dirender di server).
  timeZone: 'Asia/Jakarta',
};

export const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/project', label: 'Projects' },
  { href: '/notes', label: 'Notes' },
  { href: '/contact', label: 'Contact' },
  { href: '/support', label: 'Support' },
];

/* Pengaturan halaman Support (dulu support/support-config.js). Jangan taruh secret key di sini. */
export const SUPPORT = {
  qrisImage: '/support/qris.png',
  qrisLabel: 'Scan QRIS menggunakan aplikasi pembayaran yang mendukung QRIS.',
  qrisInfoUrl: '',
  paypalUrl: 'https://paypal.me/ardanarx',
  paypalQrImage: '/support/paypal-qr.png',
};
