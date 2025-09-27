import React from 'react';
import { siteData } from '../../data/content';
import styles from './Testimonials.module.css';

const StarRating = ({ rating }) => {
  return (
    <div className={styles.stars}>
      {[...Array(5)].map((_, index) => (
        <span 
          key={index} 
          className={`${styles.star} ${index < rating ? styles.starFilled : ''}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

const TestimonialCard = ({ testimonial }) => {
  return (
    <div className={styles.testimonialCard}>
      <div className={styles.testimonialContent}>
        <p className={styles.testimonialQuote}>"{testimonial.quote}"</p>
        <StarRating rating={testimonial.rating} />
      </div>
      <div className={styles.testimonialAuthor}>
        <div className={styles.authorAvatar}>
          {testimonial.name.charAt(0)}
        </div>
        <div className={styles.authorInfo}>
          <h4 className={styles.authorName}>{testimonial.name}</h4>
          <p className={styles.authorDetails}>
            Band Score: {testimonial.bandScore} • {testimonial.location}
          </p>
        </div>
      </div>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className="container">
        <div className={styles.testimonialsHeader}>
          <h2 className={styles.testimonialsTitle}>What Our Students Say</h2>
          <p className={styles.testimonialsSubtitle}>
            Join thousands of successful students who achieved their target IELTS scores with us
          </p>
        </div>
        <div className={styles.testimonialsGrid}>
          {siteData.testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;