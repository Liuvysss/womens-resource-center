import { Link } from 'react-router-dom';
import styles from '../styles/site.module.css';

export function ResourceCard({ description, href, icon, linkLabel, title }) {
  const isInternalLink = href.startsWith('/');

  return (
    <li className={styles.resourceCard}>
      <div className={styles.cardIcon}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>

      {isInternalLink ? (
        <Link className={`${styles.btn} ${styles.btnCard}`} to={href}>
          {linkLabel}
        </Link>
      ) : (
        <a className={`${styles.btn} ${styles.btnCard}`} href={href}>
          {linkLabel}
        </a>
      )}
    </li>
  );
}
