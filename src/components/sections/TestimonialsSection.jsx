import styles from '../../styles/site.module.css';

export function TestimonialsSection({ testimonial }) {
  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.container}>
        <div className={styles.testimonialCard}>
          <blockquote className={styles.testimonialText}>{testimonial.quote}</blockquote>
          <cite className={styles.testimonialAuthor}>- {testimonial.author}</cite>
        </div>
      </div>
    </section>
  );
}
