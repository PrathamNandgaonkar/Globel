import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={`container ${styles.navContainer}`}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoText}>Pathfinder</span>
        </Link>
        
        <div className={styles.navLinks}>
          <a href="#how-it-works" className={styles.navLink}>Our Process</a>
          <a href="#browse" className={styles.navLink}>Destinations</a>
          <a href="#support" className={styles.navLink}>Support</a>
        </div>
        
        <div className={styles.actions}>
          <Link to="#journey" className={styles.startBtn}>
            Start Your Journey
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
