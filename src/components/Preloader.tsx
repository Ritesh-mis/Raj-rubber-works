import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Preloader() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsLoading(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[200] bg-[#0A0A0B] flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="flex flex-col items-center justify-center relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-20 h-20 flex items-center justify-center overflow-hidden rounded-sm bg-white mb-8"
            >
              <img src="/images/raj-rubber-logo.jpg" alt="Raj Rubber Works Logo" className="w-full h-full object-contain" />
            </motion.div>
            
            <div className="text-white font-bold tracking-[0.3em] text-sm uppercase mb-4 overflow-hidden">
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
              >
                RAJ RUBBER WORKS
              </motion.div>
            </div>
            
            <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-orange-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            
            <motion.div 
              className="mt-4 text-xs font-mono text-slate-500 tracking-widest"
            >
              {progress.toString().padStart(3, '0')}%
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
