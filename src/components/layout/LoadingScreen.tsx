import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 1.2, delay: 2.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] bg-[#121212] flex flex-col items-center justify-center text-[#C5A880]"
    >
      <div className="overflow-hidden">
        <motion.h1 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="text-4xl md:text-6xl font-serif tracking-[0.3em] font-light uppercase"
        >
          Lagan Palace
        </motion.h1>
      </div>
      <motion.div 
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className="w-48 h-[1px] bg-[#C5A880] mt-8 origin-left"
      />
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="mt-6 text-[10px] tracking-widest uppercase text-white/50"
      >
        A Luxury Experience
      </motion.p>
    </motion.div>
  );
};
