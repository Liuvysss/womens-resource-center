import { Link } from 'react-router-dom';
import { PageHighlightsSection } from '../components/sections/PageHighlightsSection';
import { SupportCtaSection } from '../components/sections/SupportCtaSection';
import { useSiteContext } from '../context/SiteContext';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from '../styles/site.module.css';

function ActionLink({ action, className }) {
  const isInternalLink = action.href?.startsWith('/');

  if (isInternalLink) {
    return (
      <Link className={className} to={action.href}>
        {action.label}
      </Link>
    );
  }

  return (
    <a className={className} href={action.href}>
      {action.label}
    </a>
  );
}

export function SecondaryPage({ routeId }) {
  const { supportSection } = useSiteContext();
  const route = usePageMeta(routeId);

  if (!route) {
    return null;
  }

  return (
    <>
      <main id="main-content">
        <section aria-labelledby={`${route.id}-heading`} className={styles.hero}>
          <div className={styles.heroGrid}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle} id={`${route.id}-heading`}>
                {route.heading}
              </h1>
              <p className={styles.heroDescription}>{route.description}</p>

              <div className={styles.pageActions}>
                <ActionLink action={route.primaryAction} className={`${styles.btn} ${styles.btnPrimary}`} />
                <Link className={`${styles.btn} ${styles.btnOutline}`} to={route.secondaryAction.to}>
                  {route.secondaryAction.label}
                </Link>
              </div>
            </div>

            <figure className={styles.heroImage}>
              <img alt={route.image.alt} loading="eager" src={route.image.src} />
            </figure>
          </div>
        </section>

        <PageHighlightsSection
          description={route.sectionDescription}
          highlights={route.highlights}
          title={route.sectionTitle}
        />

        <SupportCtaSection content={supportSection} />
      </main>
    </>
  );
}
