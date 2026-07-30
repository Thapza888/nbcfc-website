// Programmer by Thapza
// NBCFC Animation Components with Framer Motion

import React from 'react';
import { motion } from 'framer-motion';

// Animation variants
export const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" as const }
};

// Backward-compatible variant used by legacy pages via `variants={fadeUp}`.
export const fadeUp = {
  initial: { opacity: 0, y: 60 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const }
  }
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" as const }
};

export const fadeInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6, ease: "easeOut" as const }
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" as const }
};

// Stagger animation for lists
export const staggerContainer = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
};

// Hover animations
export const hoverScale = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
  transition: { duration: 0.2 }
};

export const hoverLift = {
  whileHover: { 
    y: -8,
    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
  },
  transition: { duration: 0.3, ease: "easeOut" as const }
};

// Page transition animations
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.3 }
};

// Reusable animated components
export const AnimatedCard: React.FC<{ children: React.ReactNode; className?: string }> = ({ 
  children, 
  className = "" 
}) => (
  <motion.div
    className={`nbcfc-card ${className}`}
    {...scaleIn}
    {...hoverLift}
  >
    {children}
  </motion.div>
);

export const AnimatedButton: React.FC<{ 
  children: React.ReactNode; 
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}> = ({ children, onClick, className = "", type = "button" }) => (
  <motion.button
    type={type}
    className={`nbcfc-button ${className}`}
    onClick={onClick}
    {...hoverScale}
    whileTap={{ scale: 0.95 }}
  >
    {children}
  </motion.button>
);

export const AnimatedSection: React.FC<{ 
  children: React.ReactNode; 
  className?: string;
}> = ({ children, className = "" }) => (
  <motion.section
    className={className}
    {...fadeInUp}
    viewport={{ once: true, amount: 0.3 }}
  >
    {children}
  </motion.section>
);

// Loading animations
export const LoadingSpinner = () => (
  <motion.div
    className="flex justify-center items-center"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    <motion.div
      className="w-8 h-8 border-4 border-nbcfc-primary border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
    />
  </motion.div>
);

// Text reveal animation
export const AnimatedText: React.FC<{ 
  text: string; 
  className?: string;
  delay?: number;
}> = ({ text, className = "", delay = 0 }) => (
  <motion.h1
    className={`nbcfc-heading ${className}`}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay }}
  >
    {text}
  </motion.h1>
);
