import styles from '../../styles/site.module.css';

export function PageHighlightsSection({ description, highlights, title }) {
  return (
    <section className={styles.pageHighlightsSection}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>{title}</h2>
        <div className={styles.divider} />
        <p className={styles.sectionDescription}>{description}</p>

        <ul className={styles.pageHighlightsGrid}>
          {highlights.map((item) => (
            <li className={styles.pageHighlightItem} key={item.heading}>
              <h3 className={styles.pageHighlightHeading}>{item.heading}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
