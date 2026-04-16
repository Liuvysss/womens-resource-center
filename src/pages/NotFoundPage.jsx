import { Link } from 'react-router-dom';
import { useSiteContext } from '../context/SiteContext';
import { usePageMeta } from '../hooks/usePageMeta';
import styles from '../styles/site.module.css';

export function NotFoundPage() {
  const { notFound } = useSiteContext();

  usePageMeta('missing-page');

  return (
    <main id="main-content">
      <section aria-labelledby="not-found-heading" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <h1 className={styles.heroTitle} id="not-found-heading">
              {notFound.heading}
            </h1>
            <p className={styles.heroDescription}>{notFound.description}</p>

            <div className={styles.pageActions}>
              <Link className={`${styles.btn} ${styles.btnPrimary}`} to="/">
                Return Home
              </Link>
              <a className={`${styles.btn} ${styles.btnOutline}`} href="tel:18007997233">
                Call 24/7
              </a>
            </div>
          </div>

          <figure className={styles.heroImage}>
            <img alt="A calm and supportive scene for navigating back to available resources" src="/images/voice.jpg" />
          </figure>
        </div>
      </section>
    </main>
  );
}
