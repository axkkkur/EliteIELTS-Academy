import React from 'react';
import { siteData } from '../../data/content';
import styles from './Features.module.css';

const FeatureCard = ({ feature }) => {
  return (
    <div className={styles.featureCard}>
      <div className={styles.featureIcon}>
        {feature.icon}
      </div>
      <h3 className={styles.featureTitle}>{feature.title}</h3>
      <p className={styles.featureDescription}>{feature.description}</p>
    </div>
  );
};

const Features = () => {
  return (
    <section id="features" className={styles.features}>
      <div className="container">
        <div className={styles.featuresHeader}>
          <h2 className={styles.featuresTitle}>Why Choose EliteIELTS Academy?</h2>
          <p className={styles.featuresSubtitle}>
            Our comprehensive approach ensures you get the best IELTS preparation experience
          </p>
        </div>
        <div className={styles.featuresGrid}>
          {siteData.features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;