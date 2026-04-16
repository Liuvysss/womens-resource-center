import { useCallback, useEffect, useRef } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useSiteContext } from '../context/SiteContext';
import { useMobileNavigation } from '../hooks/useMobileNavigation';
import styles from '../styles/site.module.css';

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getNavLinkClassName({ isActive }) {
  return `${styles.navLink} ${isActive ? styles.active : ''}`.trim();
}

function isVisibleFocusableElement(element) {
  return element.getClientRects().length > 0;
}

export function SiteHeader() {
  const { brand, navigation, navigationLinks, quickExit } = useSiteContext();
  const { closeMenu, isOpen, toggleMenu } = useMobileNavigation();
  const menuButtonRef = useRef(null);
  const menuPanelRef = useRef(null);
  const closeButtonRef = useRef(null);

  const closeMenuAndRestoreFocus = useCallback(() => {
    closeMenu();
    menuButtonRef.current?.focus();
  }, [closeMenu]);

  const handleMenuKeyDown = useCallback((event) => {
    if (!isOpen || event.key !== 'Tab') {
      return;
    }

    const focusableElements = Array.from(
      menuPanelRef.current?.querySelectorAll(focusableSelector) ?? [],
    ).filter(isVisibleFocusableElement);

    if (focusableElements.length === 0) {
      return;
    }

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey && document.activeElement === firstElement) {
      event.preventDefault();
      lastElement.focus();
    }

    if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    closeButtonRef.current?.focus();

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeMenuAndRestoreFocus();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [closeMenuAndRestoreFocus, isOpen]);

  return (
    <header className={styles.siteHeader}>
      <div className={styles.navBar}>
        <Link className={styles.logo} to="/">
          <span className={styles.logoAccent}>{brand.accent}</span> {brand.fullName.replace(`${brand.accent} `, '')}
        </Link>

        <div className={styles.headerActions}>
          <button
            aria-controls="primary-navigation"
            aria-expanded={isOpen}
            aria-label={isOpen ? navigation.closeLabel : navigation.openLabel}
            className={`${styles.menuToggle} ${isOpen ? styles.menuToggleOpen : ''}`.trim()}
            onClick={toggleMenu}
            ref={menuButtonRef}
            type="button"
          >
            <span className={styles.srOnly}>
              {isOpen ? navigation.closeLabel : navigation.openLabel}
            </span>
            <span aria-hidden="true" className={styles.menuToggleLines}>
              <span className={styles.menuToggleLine} />
              <span className={styles.menuToggleLine} />
              <span className={styles.menuToggleLine} />
            </span>
          </button>
        </div>

        <div
          aria-hidden="true"
          className={`${styles.navBackdrop} ${isOpen ? styles.navBackdropVisible : ''}`.trim()}
          onClick={closeMenuAndRestoreFocus}
        />

        <nav
          aria-label="Primary"
          className={`${styles.navLinks} ${isOpen ? styles.navLinksOpen : ''}`.trim()}
          id="primary-navigation"
          onKeyDown={handleMenuKeyDown}
          ref={menuPanelRef}
        >
          <div className={styles.mobileNavHeader}>
            <div className={styles.mobileNavTopRow}>
              <Link
                aria-label={`${brand.fullName} home`}
                className={styles.mobileNavLogo}
                onClick={closeMenu}
                to="/"
              >
                <span className={styles.mobileNavLogoAccent}>{brand.accent}</span>
                <span className={styles.mobileNavLogoWordmark}>
                  {brand.fullName.replace(`${brand.accent} `, '')}
                </span>
              </Link>

              <button
                aria-label={navigation.closeLabel}
                className={styles.mobileNavClose}
                onClick={closeMenuAndRestoreFocus}
                ref={closeButtonRef}
                type="button"
              >
                Close
              </button>
            </div>

            <div className={styles.mobileNavIntro}>
              <p className={styles.mobileNavEyebrow}>{navigation.panelHeading}</p>
              <p className={styles.mobileNavDescription}>{navigation.panelDescription}</p>
            </div>
          </div>

          <div className={styles.navList}>
            {navigationLinks.map((link) => (
              <NavLink
                key={link.id}
                className={getNavLinkClassName}
                onClick={closeMenu}
                to={link.path}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          <a
            aria-label={quickExit.ariaLabel}
            className={`${styles.quickExit} ${styles.desktopQuickExit}`.trim()}
            href={quickExit.href}
            title={quickExit.title}
          >
            {quickExit.label}
          </a>

          <div className={styles.mobileNavFooter}>
            <p className={styles.mobileNavSupportText}>Need to leave quickly?</p>
            <a
              aria-label={quickExit.ariaLabel}
              className={styles.mobileQuickExit}
              href={quickExit.href}
              title={quickExit.title}
            >
              {quickExit.panelLabel}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
