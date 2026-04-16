import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const desktopMediaQuery = '(min-width: 961px)';

export function useMobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  const openMenu = useCallback(() => {
    setIsOpen(true);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsOpen((currentValue) => !currentValue);
  }, []);

  useEffect(() => {
    closeMenu();
  }, [pathname, closeMenu]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const mediaQueryList = window.matchMedia(desktopMediaQuery);
    const handleMediaChange = (event) => {
      if (event.matches) {
        closeMenu();
      }
    };

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', handleMediaChange);

      return () => {
        mediaQueryList.removeEventListener('change', handleMediaChange);
      };
    }

    mediaQueryList.addListener(handleMediaChange);

    return () => {
      mediaQueryList.removeListener(handleMediaChange);
    };
  }, [closeMenu]);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return undefined;
    }

    const { body, documentElement } = document;

    body.classList.toggle('menu-open', isOpen);
    documentElement.classList.toggle('menu-open', isOpen);

    return () => {
      body.classList.remove('menu-open');
      documentElement.classList.remove('menu-open');
    };
  }, [isOpen]);

  return {
    isOpen,
    closeMenu,
    openMenu,
    toggleMenu,
  };
}
