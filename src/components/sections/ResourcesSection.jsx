import { ResourceCard } from '../ResourceCard';
import { LegalIcon, ShelterIcon, SupportIcon } from '../icons/ResourceIcons';
import styles from '../../styles/site.module.css';

const iconMap = {
  home: <ShelterIcon />,
  shield: <LegalIcon />,
  community: <SupportIcon />,
};

export function ResourcesSection({ resources }) {
  return (
    <section className={styles.resourcesSection}>
      <div className={styles.container}>
        <ul className={styles.resourcesGrid}>
          {resources.map((resource) => (
            <ResourceCard
              description={resource.description}
              href={resource.href}
              icon={iconMap[resource.icon]}
              key={resource.title}
              linkLabel={resource.linkLabel}
              title={resource.title}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
