'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface TextStaggerProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  gap?: number;
  duration?: number;
}

export default function TextStagger({
  children,
  className = '',
  delay = 0,
  gap = 0.2,
  duration = 0.8,
}: TextStaggerProps) {
  const items = React.Children.toArray(children);

  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: gap,
        delayChildren: delay,
      },
    },
  };

  const item = {
    hidden: {
      opacity: 0,
      y: 20,
      filter: 'blur(10px)',
    },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration,
        ease: [0.22, 1, 0.36, 1], // smooth cubic bezier
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className={`space-y-2 ${className}`}
    >
      {items.map((child, index) => (
        <motion.div key={index} variants={item}>
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}
