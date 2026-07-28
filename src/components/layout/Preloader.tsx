import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const setIsLoaded = useAppStore(state => state.setIsLoaded);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsLoading(false);
            // Delay triggering hero animations until the preloader wipe has finished
            setTimeout(() => setIsLoaded(true), 800); 
          }, 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 1;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [setIsLoaded]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[10000] bg-[#0E0E0E] flex flex-col items-center justify-center"
        >
          <div className="text-6xl md:text-[10vw] font-sans text-white font-bold tracking-tighter mix-blend-difference overflow-hidden">
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: '-100%', transition: { duration: 0.5, ease: 'easeInOut' } }}
            >
              {Math.min(progress, 100)}%
            </motion.div>
          </div>
          <div className="w-64 md:w-96 h-[2px] bg-white/10 mt-8 overflow-hidden">
            <motion.div 
              className="h-full bg-white"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
