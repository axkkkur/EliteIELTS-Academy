import React from 'react';
import { siteData } from '../../data/content';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>{siteData.institute.name}</h3>
            <p className={styles.footerTagline}>{siteData.institute.tagline}</p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Quick Links</h4>
            <div className={styles.linkList}>
              {siteData.navigation.map((item) => (
                <a key={item.name} href={item.href} className={styles.footerLink}>
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Contact Info</h4>
            <div className={styles.contactInfo}>
              <p>📞 {siteData.contact.phone}</p>
              <p>✉️ {siteData.contact.email}</p>
              <p>📍 {siteData.contact.address}</p>
            </div>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.sectionTitle}>Follow Us</h4>
            <div className={styles.socialLinks}>
              <a href={siteData.contact.social.facebook} className={styles.socialLink} aria-label="Facebook">
                📘
              </a>
              <a href={siteData.contact.social.twitter} className={styles.socialLink} aria-label="Twitter">
                🐦
              </a>
              <a href={siteData.contact.social.instagram} className={styles.socialLink} aria-label="Instagram">
                📷
              </a>
              <a href={siteData.contact.social.linkedin} className={styles.socialLink} aria-label="LinkedIn">
                💼
              </a>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.copyright}>
            © {currentYear} {siteData.institute.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;