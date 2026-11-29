'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/lib/site';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Tutup menu setiap kali pindah halaman.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Tutup menu dengan ESC atau klik di luar menu.
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onClick = (event) => {
      if (!event.target.closest('.mobile-menu, .menu-toggle')) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onClick);
    };
  }, [open]);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  // Dipakai di navbar desktop dan menu mobile, jadi tautannya selalu sama.
  const links = NAV_LINKS.map((link) => (
    <Link key={link.href} href={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>
      {link.label}
    </Link>
  ));

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link href="/" className="brand" aria-label="Ardanarx Home">
          Ardanarx
        </Link>

        <div className="nav-right">
          <div className="nav-links">
            {links}
          </div>

          <button
            className={`menu-toggle${open ? ' active' : ''}`}
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${open ? ' active' : ''}`} id="mobile-menu">
        {links}
      </div>
    </header>
  );
}
