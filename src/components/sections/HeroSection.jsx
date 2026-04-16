import { Link } from 'react-router-dom';
import styles from '../../styles/site.module.css';

export function HeroSection({ content }) {
  const introText = content.heading.replace(content.accent, '').trim();

  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle} id="hero-heading">
            {introText} <span>{content.accent}</span>
          </h1>

          <p className={styles.heroDescription}>{content.description}</p>

          <Link className={`${styles.btn} ${styles.btnPrimary}`} to={content.cta.to}>
            {content.cta.label}
          </Link>
        </div>

        <figure className={styles.heroImage}>
          <img alt={content.image.alt} loading="eager" src={content.image.src} />
        </figure>
      </div>
    </section>
  );
}
