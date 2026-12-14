type EventProps = Record<string, string | number | boolean | null | undefined>;

declare global {
  interface Window {
    umami?: {
      track: (name: string, props?: EventProps) => void;
    };
  }
}

export function trackEvent(name: string, props?: EventProps) {
  if (typeof window !== 'undefined' && window.umami) {
    window.umami.track(name, props);
  }
}
