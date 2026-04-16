import styles from '../../styles/site.module.css';

export function AbuseAwarenessSection({ content }) {
  return (
    <section aria-labelledby="abuse-awareness-title" className={styles.abuseAwarenessSection}>
      <div className={styles.container}>
        <div className={styles.abuseAwarenessGrid}>
          <div className={styles.abuseAwarenessContent}>
            <h2 className={styles.sectionTitle} id="abuse-awareness-title">
              {content.title}
            </h2>
            <div className={styles.divider} />
            <p className={styles.sectionDescription}>{content.description}</p>

            <ul className={styles.abusePatternsList}>
              {content.items.map((item) => (
                <li className={styles.patternItem} key={item.heading}>
                  <h3 className={styles.patternHeading}>{item.heading}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.abuseAwarenessImage}>
            <img alt={content.image.alt} loading="lazy" src={content.image.src} />
          </div>
        </div>
      </div>
    </section>
  );
}
