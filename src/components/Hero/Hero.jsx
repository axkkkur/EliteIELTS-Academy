import React from 'react';
import { siteData } from '../../data/content';
import styles from './Hero.module.css';

const Hero = () => {
  const handleCTAClick = () => {
    // Scroll to features section
    const featuresSection = document.querySelector('#features');
    if (featuresSection) {
      featuresSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className={styles.hero}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>
              {siteData.hero.title}
            </h1>
            <p className={styles.heroSubtitle}>
              {siteData.hero.subtitle}
            </p>
            <button 
              className={`btn btn-primary btn-lg ${styles.heroCTA}`}
              onClick={handleCTAClick}
            >
              {siteData.hero.cta}
            </button>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.heroPlaceholder}>
              <span className={styles.heroIcon}>🎓</span>
              <p>Professional IELTS Training</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;