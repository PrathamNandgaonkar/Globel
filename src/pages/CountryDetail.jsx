import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  CheckCircle2, TrendingUp, Utensils, Globe, Plane, Sun, Shield,
  Laptop, PiggyBank, Building, Home, Bus, Zap, Map
} from 'lucide-react';
import { getCountryData } from '../data/countryData';
import styles from './CountryDetail.module.css';

const CountryDetail = () => {
  const { id } = useParams();
  const data = getCountryData(id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Specific icons for glance tags based on index
  const glanceIcons = [Globe, PiggyBank, Sun, Shield];
  
  // Pathway icons mapping based on card index
  const pathwayIcons = [Laptop, PiggyBank, Building];

  return (
    <div className={styles.pageWrapper}>
      
      {/* Hero Header Region */}
      <section className={styles.heroSection} style={{ backgroundImage: `url(${data.heroImage})` }}>
        <div className={styles.heroOverlay}></div>
        <div className={`container ${styles.heroContainer}`}>
          
          <div className={styles.heroContent}>
            <span className={styles.spotlightTag}>DESTINATION SPOTLIGHT</span>
            <h1 className={styles.title}>Welcome to <br />{data.name}.</h1>
            <p className={styles.tagline}>{data.tagline}</p>
          </div>

        </div>
      </section>

      {/* overlap stat cards */}
      <section className={styles.overlapSection}>
        <div className={`container ${styles.overlapGrid}`}>
          
          <div className={`${styles.overlapCard} ${styles.glanceCard}`}>
            <h3 className={styles.glanceTitle}>At a Glance</h3>
            <p className={styles.glanceText}>
              {data.name} consistently ranks as one of the safest and most welcoming countries globally, offering a high quality of life.
            </p>
            <div className={styles.glanceTags}>
              {data.glance.tags.map((tag, i) => {
                const Icon = glanceIcons[i % glanceIcons.length];
                return (
                  <span key={i} className={styles.glanceTag}>
                    <Icon size={14} className={styles.tagIcon} />
                    {tag}
                  </span>
                )
              })}
            </div>
          </div>

          <div className={`${styles.overlapCard} ${styles.rankingCard}`}>
            <TrendingUp size={24} className={styles.rankingIconTop} />
            <div className={styles.rankingBody}>
              <span className={styles.num}>{data.ranking.num}</span>
              <span className={styles.label}>{data.ranking.label}</span>
            </div>
          </div>

          <div className={`${styles.overlapCard} ${styles.highlightCard}`}>
            <Utensils size={24} className={styles.highlightIconTop} />
            <div className={styles.highlightBody}>
              <span className={styles.title}>{data.highlight.title}</span>
              <span className={styles.label}>{data.highlight.label}</span>
            </div>
          </div>

        </div>
      </section>

      {/* Pathway Options Section */}
      <section className={styles.pathwaySection}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Your Pathway Options</h2>
            <p className={styles.sectionSubtext}>
              We've simplified the three most popular routes to residency. Choose the one that best matches your lifestyle and professional goals.
            </p>
          </div>

          <div className={styles.pathwayGrid}>
            {data.routes.map((route, i) => {
              const Icon = pathwayIcons[i % pathwayIcons.length];
              return (
                <div key={route.id} className={styles.pathCard}>
                  {route.popular && <div className={styles.popularBadge}>Most Popular</div>}
                  
                  <div className={styles.pathCardHeader}>
                    <div className={`${styles.iconWrapper} ${styles[`iconWrapper${i}`]}`}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h4 className={styles.pathCardName}>{route.name}</h4>
                      <span className={styles.pathCardSubtitle}>{route.subtitle}</span>
                    </div>
                  </div>
                  
                  <p className={styles.pathCardDesc}>{route.desc}</p>
                  
                  <ul className={styles.pathCardPoints}>
                    {route.points.map((pt, j) => (
                      <li key={j}>
                        <CheckCircle2 size={16} className={route.popular ? styles.checkPopular : styles.checkNormal} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                  
                  <button className={`${styles.pathBtn} ${route.popular ? styles.btnPopular : styles.btnNormal}`}>
                    {route.btnLabel}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Affordable Lifestyle Section */}
      <section className={styles.lifestyleSection}>
        <div className="container">
          <div className={styles.lifestyleGrid}>
            
            <div className={styles.lifestyleLeft}>
              <h2 className={styles.sectionTitle}>Affordable Lifestyle</h2>
              <p className={styles.sectionSubtext}>
                {data.name} remains one of the most cost-effective destinations. Here's a simple look at what you can expect to spend for a premium lifestyle.
              </p>

              <div className={styles.expenseTable}>
                <div className={styles.tableHead}>
                  <span>EXPENSE CATEGORY</span>
                  <span className={styles.textRight}>AVERAGE MONTHLY COST</span>
                </div>
                
                <div className={styles.tableRow}>
                  <div className={styles.colCategory}>
                    <Home size={18} className={styles.expenseIcon} />
                    <span>{data.expenses[0].category}</span>
                  </div>
                  <div className={styles.colCost}>{data.expenses[0].cost}</div>
                </div>

                <div className={styles.tableRow}>
                  <div className={styles.colCategory}>
                    <Utensils size={18} className={styles.expenseIcon} />
                    <span>{data.expenses[1].category}</span>
                  </div>
                  <div className={styles.colCost}>{data.expenses[1].cost}</div>
                </div>

                <div className={styles.tableRow}>
                  <div className={styles.colCategory}>
                    <Bus size={18} className={styles.expenseIcon} />
                    <span>{data.expenses[2].category}</span>
                  </div>
                  <div className={styles.colCost}>{data.expenses[2].cost}</div>
                </div>

                <div className={styles.tableRow}>
                  <div className={styles.colCategory}>
                    <Zap size={18} className={styles.expenseIcon} />
                    <span>{data.expenses[3].category}</span>
                  </div>
                  <div className={styles.colCost}>{data.expenses[3].cost}</div>
                </div>
              </div>
            </div>

            <div className={styles.lifestyleRight}>
              <img src={data.lifestyleImage} alt="Lifestyle in destination" className={styles.lifestyleImg} />
            </div>

          </div>
        </div>
      </section>

      {/* Dark Footer CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaContent}>
            <Map size={48} className={styles.ctaIcon} />
            <h2 className={styles.ctaTitle}>Ready to start your {data.name} chapter?</h2>
            <p className={styles.ctaSub}>
              Our empathetic experts are here to turn this roadmap into your reality. Let's find the exact path that fits your dreams.
            </p>
            <div className={styles.ctaButtons}>
              <button className={styles.ctaBtnPrimary}>Connect with a Local Expert</button>
              <button className={styles.ctaBtnSecondary}>Retake Assessment</button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default CountryDetail;
