import styles from '../../styles/site.module.css';

export function CalmSection({ heading }) {
  const emphasizedText = 'You are safe here.';

  return (
    <section className={`${styles.welcomeCalmSection} ${styles.fullWidth}`} id="welcome-message">
      <div className={styles.container}>
        <div className={styles.calmInnerBox}>
          <h2 className={styles.calmMainTitle}>
            {heading.replace(emphasizedText, '').trim()}{' '}
            <strong>{emphasizedText}</strong>
          </h2>
        </div>
      </div>
    </section>
  );
}
