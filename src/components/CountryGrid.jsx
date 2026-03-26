import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './CountryGrid.module.css';

const CARDS = [
  { id: 'esp', name: 'Spain', image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=600&q=80', flag: '🇪🇸', score: 94, tags: ['Best for Sun', 'Affordable', 'Easy Visa'], metrics: { cost: 'Medium', visa: 'Easy', qol: 'High' } },
  { id: 'deu', name: 'Germany', image: 'https://images.unsplash.com/photo-1560930950-5cc20e80e392?auto=format&fit=crop&w=600&q=80', flag: '🇩🇪', score: 88, tags: ['Tech Jobs', 'Secure', 'Great Healthcare'], metrics: { cost: 'High', visa: 'Medium', qol: 'Very High' } },
  { id: 'can', name: 'Canada', image: 'https://images.unsplash.com/photo-1559511260-66a654ae982a?auto=format&fit=crop&w=600&q=80', flag: '🇨🇦', score: 85, tags: ['Friendly', 'Diverse', 'Path to PR'], metrics: { cost: 'High', visa: 'Easy', qol: 'Very High' } },
  { id: 'prt', name: 'Portugal', image: 'https://images.unsplash.com/photo-1558904541-efa843a96f0f?auto=format&fit=crop&w=600&q=80', flag: '🇵🇹', score: 92, tags: ['Digital Nomad', 'Low Cost', 'Safe'], metrics: { cost: 'Low', visa: 'Easy', qol: 'High' } },
  { id: 'are', name: 'UAE', image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80', flag: '🇦🇪', score: 81, tags: ['Zero Tax', 'Modern', 'Business'], metrics: { cost: 'Very High', visa: 'Easy', qol: 'High' } },
  { id: 'sgp', name: 'Singapore', image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80', flag: '🇸🇬', score: 80, tags: ['Safe', 'Tech Hub', 'Clean'], metrics: { cost: 'Very High', visa: 'Hard', qol: 'Very High' } },
];

const CountryGrid = () => {
  return (
    <section className={styles.gridSection} id="browse">
      <div className="container">
        
        <div className={styles.header}>
          <h2 className={styles.title}>Explore <span className="gradient-text">Trending Destinations</span></h2>
          <p className={styles.subtitle}>Discover the most popular relocation spots for expats and nomads.</p>
        </div>

        <div className={styles.gridContainer}>
          {CARDS.map((card, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              key={card.id}
            >
              <Link to={`/country/${card.id}`} className={styles.card}>
                
                <div className={styles.cardImageContainer}>
                  <img src={card.image} alt={card.name} className={styles.cardImage} />
                  <div className={styles.scoreBadge}>{card.score} Score</div>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardHeader}>
                    <div className={styles.flagNameGroup}>
                      <span className={styles.flag}>{card.flag}</span>
                      <h3 className={styles.countryName}>{card.name}</h3>
                    </div>
                  </div>

                  <div className={styles.metricsGroup}>
                    <div className={styles.metric}>
                      <span className={styles.metricLabel}>Cost</span>
                      <span className={styles.metricValue}>{card.metrics.cost}</span>
                    </div>
                    <div className={styles.metric}>
                      <span className={styles.metricLabel}>Visa</span>
                      <span className={styles.metricValue}>{card.metrics.visa}</span>
                    </div>
                    <div className={styles.metric}>
                      <span className={styles.metricLabel}>QoL</span>
                      <span className={styles.metricValue}>{card.metrics.qol}</span>
                    </div>
                  </div>

                  <div className={styles.tagsGroup}>
                    {card.tags.map((tag, j) => (
                      <span key={j} className={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div className={styles.cardFooter}>
                    <span className={styles.viewLink}>View Details</span>
                    <ChevronRight size={18} className={styles.arrowIcon} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CountryGrid;
