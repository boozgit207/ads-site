'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/** Scroll vers l’ancre (#…) après navigation client Next.js */
export default function HashScrollHandler() {
  const pathname = usePathname();

  useEffect(() => {
    const scrollToHash = () => {
      const raw = window.location.hash;
      if (!raw || raw.length < 2) return;
      const rawId = decodeURIComponent(raw.slice(1));
      const id = rawId === 'qui-sommes-nous' ? 'a-propos' : rawId;
      const el = document.getElementById(id);
      if (el) {
        requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };

    const t = window.setTimeout(scrollToHash, 100);
    window.addEventListener('hashchange', scrollToHash);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, [pathname]);

  return null;
}
