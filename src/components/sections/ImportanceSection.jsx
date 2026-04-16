import styles from '../../styles/site.module.css';

export function ImportanceSection({ content }) {
  return (
    <section aria-labelledby="importance-title" className={styles.importanceSection}>
      <div className={styles.container}>
        <div className={styles.importanceGrid}>
          <div className={styles.importanceImage}>
            <img alt={content.image.alt} loading="lazy" src={content.image.src} />
          </div>

          <div className={styles.importanceContent}>
            <h2 className={styles.sectionTitle} id="importance-title">
              {content.title}
            </h2>
            <div className={styles.divider} />
            <p className={styles.sectionDescription}>{content.description}</p>

            <ul className={styles.benefitsList}>
              {content.items.map((item) => (
                <li className={styles.benefitItem} key={item.heading}>
                  <h3 className={styles.benefitHeading}>{item.heading}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
