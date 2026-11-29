'use client';

import { useEffect } from 'react';

/* Mengikuti tema sistem (dulu di script.js). Kelas awal dipasang oleh script inline di <head> agar tidak berkedip. */
export default function ThemeSync() {
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => document.documentElement.classList.toggle('dark-mode', media.matches);

    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, []);

  return null;
}
