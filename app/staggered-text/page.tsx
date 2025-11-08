'use client';

import { motion, useInView, Variants, Transition } from 'framer-motion';
import { useRef } from 'react';

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const springTransition: Transition = {
  type: 'spring', // literal type
  stiffness: 100,
  damping: 12,
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: springTransition },
};

const StaggeredList = () => {
  const ref = useRef<HTMLUListElement>(null);
  const isInView = useInView(ref, { once: true });

  const titles = ['First Title', 'Second Title', 'Third Title', 'Fourth Title', 'Fifth Title'];

  return (
    <div className="min-h-[200vh] bg-black text-white flex items-center justify-center">
      <motion.ul
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'show' : 'hidden'}
        className="space-y-4 text-3xl font-bold"
      >
        {titles.map((title, index) => (
          <motion.li key={index} variants={itemVariants} className="bg-gray-800 p-4 rounded-lg">
            {title}
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

export default StaggeredList;
