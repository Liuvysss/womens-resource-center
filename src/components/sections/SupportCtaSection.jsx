import { ContactForm } from '../ContactForm';
import styles from '../../styles/site.module.css';

export function SupportCtaSection({ content }) {
  return (
    <section className={styles.supportCta}>
      <div className={styles.container}>
        <div className={styles.ctaGrid}>
          <div className={styles.ctaContent}>
            <h2 className={styles.sectionTitle}>{content.title}</h2>
            <div className={styles.divider} />
            <p className={styles.sectionDescription}>{content.description}</p>

            <div className={styles.contactInfo}>
              {content.contacts.map((contact) => (
                <div className={styles.contactItem} key={contact.label}>
                  <strong>{contact.label}</strong>
                  <a className={styles.contactLink} href={contact.href}>
                    {contact.value}
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.ctaFormContainer}>
            <ContactForm form={content.form} />
          </div>
        </div>
      </div>
    </section>
  );
}
