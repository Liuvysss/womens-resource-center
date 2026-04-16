import { useEffect, useRef } from 'react';
import { useSiteContext } from '../context/SiteContext';
import { useEmergencyBanner } from '../hooks/useEmergencyBanner';
import styles from '../styles/site.module.css';

export function EmergencyBanner() {
  const { emergency } = useSiteContext();
  const { dismissBanner, isDismissed, isOpen, openBanner, reopenBanner } = useEmergencyBanner();
  const closeButtonRef = useRef(null);
  const desktopReopenButtonRef = useRef(null);
  const mobileTriggerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
    }
  }, [isOpen]);

  const handleDismiss = () => {
    dismissBanner();

    if (typeof window === 'undefined') {
      return;
    }

    window.requestAnimationFrame(() => {
      const isMobileViewport = window.matchMedia('(max-width: 960px)').matches;

      if (isMobileViewport) {
        mobileTriggerRef.current?.focus();
        return;
      }

      desktopReopenButtonRef.current?.focus();
    });
  };

  return (
    <>
      <aside
        aria-describedby="emergency-banner-description emergency-banner-note"
        aria-labelledby="emergency-banner-title"
        className={`${styles.emergencyBanner} ${isDismissed ? styles.isHidden : ''} ${isOpen ? styles.mobileBannerOpen : ''}`.trim()}
        id="emergency-banner-panel"
        role="region"
      >
        <div className={styles.bannerContent}>
          <div className={styles.bannerHeader}>
            <div className={styles.bannerBadge}>
              <span aria-hidden="true" className={styles.bannerIcon}>
                !
              </span>
              Immediate Safety
            </div>

            <button
              aria-label={emergency.dismissLabel}
              className={styles.bannerClose}
              onClick={handleDismiss}
              ref={closeButtonRef}
              type="button"
            >
              &times;
            </button>
          </div>

          <div className={styles.bannerMain}>
            <h2 className={styles.bannerTitle} id="emergency-banner-title">
              {emergency.title}
            </h2>

            <p className={styles.bannerDescription} id="emergency-banner-description">
              {emergency.description}
            </p>

            <div className={styles.bannerActions}>
              {emergency.actions.map((action) => (
                <a
                  className={
                    action.variant === 'primary'
                      ? `${styles.bannerAction} ${styles.bannerActionPrimary}`
                      : `${styles.bannerAction} ${styles.bannerActionSecondary}`
                  }
                  href={action.href}
                  key={action.label}
                >
                  {action.label}
                </a>
              ))}
            </div>

            <p className={styles.bannerNote} id="emergency-banner-note">
              {emergency.note}
            </p>
          </div>
        </div>
      </aside>

      <button
        aria-label={emergency.reopenLabel}
        className={`${styles.emergencyReopenTab} ${isDismissed ? styles.isVisible : ''}`.trim()}
        onClick={reopenBanner}
        ref={desktopReopenButtonRef}
        type="button"
      >
        <span aria-hidden="true">!</span> {emergency.buttonLabel}
      </button>

      <button
        aria-controls="emergency-banner-panel"
        aria-expanded={isOpen}
        aria-label={emergency.mobileTriggerLabel}
        className={`${styles.mobileEmergencyTrigger} ${isOpen ? styles.mobileEmergencyTriggerHidden : ''}`.trim()}
        onClick={openBanner}
        ref={mobileTriggerRef}
        type="button"
      >
        <span aria-hidden="true" className={styles.mobileEmergencyTriggerIcon}>
          !
        </span>
        <span className={styles.srOnly}>{emergency.mobileTriggerLabel}</span>
      </button>
    </>
  );
}
