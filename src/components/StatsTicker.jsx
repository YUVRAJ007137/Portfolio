import React from 'react';
import { motion } from 'framer-motion';
import './StatsTicker.css';

const primaryStripItems = [
  'React Native',
  'Expo Router',
  'React',
  'Next.js',
  'TypeScript',
  'Python',
  'Three.js',
  'WebRTC',
  'FFmpeg',
  'Flutter',
  'OpenCV',
  'Gemini API',
  'Supabase',
  'Razorpay',
  'PostgreSQL',
  'Tailwind CSS',
];

const secondaryStripItems = [
  '5K+ Zivro Downloads',
  'VYROX on MS Store',
  '16 Live Systems',
  '24 Public GitHub Repos',
  'Product Management',
  'End-to-End Encrypted',
  'BE Artificial Intelligence',
  'Full-Stack & AI',
];

const StatsTicker = () => {
  return (
    <motion.section
      className="ticker-cross"
      aria-label="Core stack and engineering highlights"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Strip 2 (Back): Tilted +3.5deg, sliding Left -> Right */}
      <div className="ticker-ribbon ticker-ribbon--back">
        <div className="ticker__track ticker__track--ltr">
          {[0, 1, 2].map((groupIdx) => (
            <div className="ticker__group" key={groupIdx} aria-hidden={groupIdx > 0}>
              {secondaryStripItems.map((label) => (
                <React.Fragment key={`back-${groupIdx}-${label}`}>
                  <span className="ticker__item">{label}</span>
                  <span className="ticker__sep" aria-hidden="true">✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Strip 1 (Front): Tilted -3.5deg, sliding Right -> Left */}
      <div className="ticker-ribbon ticker-ribbon--front">
        <div className="ticker__track ticker__track--rtl">
          {[0, 1, 2].map((groupIdx) => (
            <div className="ticker__group" key={groupIdx} aria-hidden={groupIdx > 0}>
              {primaryStripItems.map((tech) => (
                <React.Fragment key={`front-${groupIdx}-${tech}`}>
                  <span className="ticker__item">{tech}</span>
                  <span className="ticker__sep" aria-hidden="true">◆</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default StatsTicker;
