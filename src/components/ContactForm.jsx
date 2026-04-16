import { useContactForm } from '../hooks/useContactForm';
import styles from '../styles/site.module.css';

export function ContactForm({ form }) {
  const { formValues, handleChange, handleSubmit } = useContactForm();

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit}>
      {form.fields.map((field) => (
        <div className={styles.formGroup} key={field.id}>
          <label htmlFor={field.id}>{field.label}</label>

          {field.as === 'textarea' ? (
            <textarea
              id={field.id}
              name={field.name}
              onChange={handleChange}
              placeholder={field.placeholder}
              rows={field.rows}
              value={formValues[field.name] ?? ''}
            />
          ) : (
            <input
              id={field.id}
              name={field.name}
              onChange={handleChange}
              placeholder={field.placeholder}
              required={field.required ?? false}
              type={field.type}
              value={formValues[field.name] ?? ''}
            />
          )}
        </div>
      ))}

      <button className={`${styles.btn} ${styles.btnPrimary} ${styles.formSubmit}`} type="submit">
        {form.submitLabel}
      </button>

      <p className={styles.formDisclaimer}>{form.disclaimer}</p>
    </form>
  );
}
