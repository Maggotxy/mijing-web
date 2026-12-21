'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

export default function Analytics() {
  const src = process.env.NEXT_PUBLIC_UMAMI_SRC;
  const websiteId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;

  useEffect(() => {
    if (!src || !websiteId) return;
    if (document.querySelector('script[data-umami]')) return;

    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.defer = true;
    script.dataset.websiteId = websiteId;
    script.dataset.umami = 'true';
    document.head.appendChild(script);

    const onClick = (event: MouseEvent) => {
      const target =
        event.target instanceof Element ? event.target.closest('a') : null;
      const href = target?.getAttribute('href') || '';
      if (href.startsWith('https://app.mjvia.com')) {
        trackEvent(href.includes('#signup=') ? 'click_trial' : 'click_workbench', { href: href.split(/[?#]/)[0] });
      } else if (href === '/booking' || href.startsWith('/booking?')) {
        trackEvent('click_demo', { href });
      } else if (href.startsWith('tel:')) {
        trackEvent('click_phone', { href });
      } else if (href.startsWith('mailto:')) {
        trackEvent('click_email', { href });
      }
    };

    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      script.remove();
    };
  }, [src, websiteId]);

  return null;
}
