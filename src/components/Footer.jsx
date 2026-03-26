import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerContainer}`}>
        
        <div className={styles.brandBox}>
          <h4 className={styles.brand}>Pathfinder</h4>
          <p className={styles.copyright}>
            © 2026 Pathfinder. Your journey curated with care.
          </p>
        </div>
        
        <div className={styles.linksRow}>
          <div className={styles.linkCol}>
            <span className={styles.colTitle}>RESOURCES</span>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
          
          <div className={styles.linkCol}>
            <span className={styles.colTitle}>SUPPORT</span>
            <a href="#help">Help Center</a>
            <a href="#contact">Contact Support</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
