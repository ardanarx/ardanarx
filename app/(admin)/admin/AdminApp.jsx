'use client';

import { useEffect, useRef } from 'react';
import { getBrowserClient } from '@/lib/supabase';
import ADMIN_MARKUP from './markup';
import { initAdmin } from './admin-script';

/*
 * Panel admin dijalankan sebagai "island" client-side:
 * markup dimasukkan ke DOM, lalu logika asli (admin-script.js) dipasang di atasnya.
 * Cleanup melepas listener global dan langganan auth saat komponen dilepas
 * (penting untuk React Strict Mode yang menjalankan effect dua kali di mode dev).
 */
export default function AdminApp() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    root.innerHTML = ADMIN_MARKUP;
    const cleanup = initAdmin(getBrowserClient());

    return () => {
      cleanup();
      document.body.classList.remove('sidebar-open', 'modal-open');
      root.innerHTML = '';
    };
  }, []);

  return <div ref={rootRef} />;
}
