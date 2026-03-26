import React from 'react';
import { motion } from 'framer-motion';
import { Network, Map, MessageCircle } from 'lucide-react';
import styles from './Roadmap.module.css';

const steps = [
  { 
    id: 1, 
    icon: Network, 
    title: 'Take the Quiz', 
    desc: 'Tell us about your lifestyle, budget, and career goals so we can narrow down your best options.' 
  },
  { 
    id: 2, 
    icon: Map, 
    title: 'Personal Roadmap', 
    desc: 'Receive a step-by-step bespoke relocation plan tailored perfectly to your profile.' 
  },
  { 
    id: 3, 
    icon: MessageCircle, 
    title: 'Connect with Experts', 
    desc: 'Get verified advice on visas, real estate, and taxation in your chosen country.' 
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const Roadmap = () => {
  return (
    <section className={styles.roadmapSection} id="how-it-works">
      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className={styles.header}
        >
          <h2 className={styles.title}>How We Work</h2>
          <p className={styles.subtitle}>Your journey to a new life, simplified.</p>
        </motion.div>

        <div className={styles.workflowContainer}>
          {/* Background horizontal dashed line */}
          <div className={styles.dashedLine}></div>

          <motion.div 
            className={styles.stepsWrapper}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <motion.div key={step.id} variants={itemVariants} className={styles.step}>
                  <div className={styles.iconNode}>
                    <span className={styles.stepNumber}>{step.id}</span>
                  </div>
                  
                  <div className={styles.content}>
                    <div className={styles.iconCircle}>
                       <Icon size={24} className={styles.lucideIcon} />
                    </div>
                    <h3 className={styles.stepTitle}>{step.title}</h3>
                    <p className={styles.stepDesc}>{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
