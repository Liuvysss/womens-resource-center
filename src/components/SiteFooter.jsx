import { Link } from 'react-router-dom';
import { useSiteContext } from '../context/SiteContext';
import styles from '../styles/site.module.css';

function FooterLink({ ariaLabel, className, href, children }) {
  if (href?.startsWith('/')) {
    return (
      <Link aria-label={ariaLabel} className={className} to={href}>
        {children}
      </Link>
    );
  }

  return (
    <a aria-label={ariaLabel} className={className} href={href}>
      {children}
    </a>
  );
}

function FooterNavSection({ headingId, links, title }) {
  return (
    <nav aria-labelledby={headingId} className={styles.footerSection}>
      <h3 className={styles.footerSectionHeading} id={headingId}>
        {title}
      </h3>

      <ul className={styles.footerNavList}>
        {links.map((link) => (
          <li key={link.id ?? link.label}>
            <FooterLink className={styles.footerNavLink} href={link.href ?? link.path}>
              {link.label}
            </FooterLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  const { brand, footer, navigationLinks, supportSection } = useSiteContext();
  const currentYear = new Date().getFullYear();
  const brandSuffix = brand.fullName.replace(`${brand.accent} `, '');
  const footerNavigationLinks = [
    {
      id: 'home',
      label: footer.homeLabel,
      href: '/',
    },
    ...navigationLinks.map((link) => ({
      id: link.id,
      label: link.label,
      href: link.path,
    })),
  ];

  return (
    <footer aria-label={footer.ariaLabel} className={styles.siteFooter}>
      <div className={styles.footerShell}>
        <div className={styles.footerMain}>
          <section aria-labelledby="footer-brand-heading" className={`${styles.footerSection} ${styles.footerBrandSection}`}>
            <h2 className={styles.footerBrandHeading} id="footer-brand-heading">
              <Link aria-label={`${brand.fullName} home`} className={styles.footerLogo} to="/">
                <span className={styles.footerLogoAccent}>{brand.accent}</span>
                <span className={styles.footerLogoWordmark}>{brandSuffix}</span>
              </Link>
            </h2>

            <p className={styles.footerDescription}>{footer.description}</p>

            <div className={styles.footerCtaCard}>
              <p className={styles.footerCtaEyebrow}>{footer.cta.eyebrow}</p>
              <p className={styles.footerCtaText}>{footer.cta.description}</p>
              <Link className={`${styles.btn} ${styles.btnPrimary} ${styles.footerCtaButton}`} to={footer.cta.to}>
                {footer.cta.label}
              </Link>
            </div>
          </section>

          <FooterNavSection
            headingId="footer-navigation-heading"
            links={footerNavigationLinks}
            title={footer.navigationHeading}
          />

          <FooterNavSection
            headingId="footer-resources-heading"
            links={footer.resourceLinks}
            title={footer.resourcesHeading}
          />

          <section aria-labelledby="footer-contact-heading" className={styles.footerSection}>
            <h3 className={styles.footerSectionHeading} id="footer-contact-heading">
              {footer.contactHeading}
            </h3>

            <p className={styles.footerContactNote}>{footer.contactNote}</p>

            <address className={styles.footerAddress}>
              <ul className={styles.footerContactList}>
                {supportSection.contacts.map((contact) => (
                  <li className={styles.footerContactItem} key={contact.label}>
                    <span className={styles.footerContactLabel}>{contact.label}</span>
                    <FooterLink className={styles.footerContactLink} href={contact.href}>
                      {contact.value}
                    </FooterLink>
                  </li>
                ))}
              </ul>
            </address>
          </section>
        </div>

        <div className={styles.footerBottom}>
          <small className={styles.footerCopyright}>
            &copy; <time dateTime={`${currentYear}`}>{currentYear}</time>{' '}
            <span className={styles.footerBrandName}>{brand.fullName}</span>
          </small>
        </div>
      </div>
    </footer>
  );
}
