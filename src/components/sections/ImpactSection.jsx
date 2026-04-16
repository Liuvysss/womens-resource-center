import styles from '../../styles/site.module.css';

export function ImpactSection({ stats }) {
  return (
    <section className={styles.impactSection}>
      <div className={`${styles.container} ${styles.impactContainer}`}>
        {stats.map((stat) => (
          <div className={styles.impactStat} key={stat.number}>
            <span className={styles.statNumber}>{stat.number}</span>
            <span className={styles.statLabel}>{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
