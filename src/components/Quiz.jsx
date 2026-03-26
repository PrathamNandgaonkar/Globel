import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, RefreshCcw } from 'lucide-react';
import styles from './Quiz.module.css';

const MOCK_QUESTIONS = [
  {
    id: 'budget',
    title: 'What is your monthly living budget?',
    subtitle: 'Includes rent, food, and basic utilities.',
    options: ['Under $1,500', '$1,500 - $3,000', '$3,000 - $5,000', 'No Limit'],
  },
  {
    id: 'climate',
    title: 'What climate do you prefer?',
    options: ['Warm & Tropical', 'Mild & Temperate', 'Cold & Snowy', 'Four Distinct Seasons'],
  },
  {
    id: 'vibe',
    title: 'Choose your ideal lifestyle vibe:',
    options: ['Bustling Metropolis', 'Quiet Mountain Town', 'Beachside Community', 'Historic European City'],
  }
];

const MOCK_RESULTS = [
  { name: 'Spain', score: 94, reason: 'Matches your temperate climate preference and $2k budget.', flag: '🇪🇸' },
  { name: 'Portugal', score: 88, reason: 'Great cost of living, coastal vibe.', flag: '🇵🇹' },
  { name: 'Germany', score: 76, reason: 'Strong career opportunities, four seasons.', flag: '🇩🇪' },
];

const Quiz = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (option) => {
    setAnswers({ ...answers, [MOCK_QUESTIONS[currentStep].id]: option });
    
    // Auto-advance after small delay for smooth experience
    setTimeout(() => {
      if (currentStep < MOCK_QUESTIONS.length - 1) {
        setCurrentStep(prev => prev + 1);
      } else {
        setIsFinished(true);
      }
    }, 400);
  };

  const resetQuiz = () => {
    setAnswers({});
    setCurrentStep(0);
    setIsFinished(false);
  };

  const progress = ((currentStep) / MOCK_QUESTIONS.length) * 100;

  return (
    <section className={styles.quizSection} id="quiz">
      <div className={`container ${styles.quizContainer}`}>
        
        <div className={styles.header}>
          <h2 className={styles.title}>Find Your Match</h2>
          <p className={styles.subtitle}>Answer 3 quick questions to discover your ideal destination.</p>
        </div>

        <div className={styles.glassCard}>
          {!isFinished && (
            <div className={styles.progressBar}>
              <motion.div 
                className={styles.progressFill} 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.5 }}
              />
            </div>
          )}

          <div className={styles.cardContent}>
            <AnimatePresence mode="wait">
              {!isFinished ? (
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                  className={styles.questionBlock}
                >
                  <span className={styles.stepIndicator}>Question {currentStep + 1} of {MOCK_QUESTIONS.length}</span>
                  <h3 className={styles.questionTitle}>{MOCK_QUESTIONS[currentStep].title}</h3>
                  {MOCK_QUESTIONS[currentStep].subtitle && (
                    <p className={styles.questionSubtitle}>{MOCK_QUESTIONS[currentStep].subtitle}</p>
                  )}
                  
                  <div className={styles.optionsGrid}>
                    {MOCK_QUESTIONS[currentStep].options.map((opt, i) => {
                      const isSelected = answers[MOCK_QUESTIONS[currentStep].id] === opt;
                      return (
                        <button 
                          key={i}
                          className={`${styles.optionBtn} ${isSelected ? styles.selected : ''}`}
                          onClick={() => handleSelect(opt)}
                        >
                          <span className={styles.optionText}>{opt}</span>
                          {isSelected && <CheckCircle2 size={20} className={styles.checkIcon} />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className={styles.resultsBlock}
                >
                  <div className={styles.resultsHeader}>
                    <h3 className={styles.resultsTitle}>Your Top Matches</h3>
                    <button onClick={resetQuiz} className={styles.resetBtn}>
                      <RefreshCcw size={16} /> Retake Quiz
                    </button>
                  </div>
                  
                  <div className={styles.matchesList}>
                    {MOCK_RESULTS.map((res, i) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.15 }}
                        className={styles.matchCard} 
                        key={i}
                      >
                        <div className={styles.matchHeader}>
                          <span className={styles.flag}>{res.flag}</span>
                          <h4 className={styles.countryName}>{res.name}</h4>
                          <span className={styles.matchScore}>{res.score}% Match</span>
                        </div>
                        <p className={styles.matchReason}>{res.reason}</p>
                        <a href={`/country/${res.name.toLowerCase()}`} className={styles.viewDetailsLink}>
                          View Details <ChevronRight size={16} />
                        </a>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Quiz;
