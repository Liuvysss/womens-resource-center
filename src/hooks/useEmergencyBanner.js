import { useEffect, useState } from 'react';

const storageKey = 'wrc-emergency-banner-dismissed';

function readStoredValue() {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.localStorage.getItem(storageKey) === 'true';
}

export function useEmergencyBanner() {
  const [isDismissed, setIsDismissed] = useState(readStoredValue);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const syncBannerState = (event) => {
      if (event.key === storageKey) {
        setIsDismissed(event.newValue === 'true');
        if (event.newValue === 'true') {
          setIsOpen(false);
        }
      }
    };

    window.addEventListener('storage', syncBannerState);

    return () => {
      window.removeEventListener('storage', syncBannerState);
    };
  }, []);

  const dismissBanner = () => {
    window.localStorage.setItem(storageKey, 'true');
    setIsDismissed(true);
    setIsOpen(false);
  };

  const openBanner = () => {
    window.localStorage.removeItem(storageKey);
    setIsDismissed(false);
    setIsOpen(true);
  };

  return {
    isOpen,
    isDismissed,
    dismissBanner,
    openBanner,
    reopenBanner: openBanner,
  };
}
