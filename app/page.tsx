"use client";

import { motion, useScroll } from "motion/react";

export default function Home() {
  const { scrollYProgress } = useScroll();

  console.log(scrollYProgress);

  return (
    <div className=' h-screen flex justify-center items-center'>
      <motion.p
        initial={{y: 0 }}
        animate={{ y:[0, 100, 50]}}
        className='text-5xl text-muted-foreground font-bold px-50'
      >
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo doloribus in nostrum sequi officiis, vero
        aspernatur optio accusantium nobis dignissimos dolorem quibusdam nihil ipsa cum.
      </motion.p>
    </div>
  );
}
