import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Hero3D } from './Hero3D';
import { useRef } from 'react';
import { Magnetic } from './Magnetic';
import { Link } from 'react-router-dom';

export function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Framer motion variants for staggering text
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 2.5 } // wait for preloader
    }
  };

  const wordVars = {
    hidden: { y: "100%", opacity: 0 },
    show: { y: "0%", opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any } }
  };

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0A0A0B]"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/5 rounded-full blur-[120px] -mr-40 -mt-40 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] -ml-20 -mb-20 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full relative z-10 grid lg:grid-cols-12 gap-8 items-center h-full pt-12 lg:pt-0">
        
        {/* Text Content */}
        <motion.div 
          style={{ y: yText, opacity: opacityText }}
          className="flex flex-col gap-6 lg:col-span-7 justify-center"
          variants={containerVars}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={wordVars}
            className="flex items-center space-x-3 mb-4"
          >
            <span className="h-[1px] w-12 bg-orange-500"></span>
            <span className="uppercase tracking-[0.5em] text-xs font-bold text-orange-500">
              Est. 2017 | Tier 1 Supplier
            </span>
          </motion.div>

          <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-black leading-[0.9] tracking-tighter text-white uppercase mb-4 flex flex-col">
            <div className="overflow-hidden"><motion.span variants={wordVars} className="block">Precision</motion.span></div>
            <div className="overflow-hidden">
               <motion.span variants={wordVars} className="block pb-2">
                 Rubber <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-300">Engineering</span>
               </motion.span>
            </div>
          </h1>

          <div className="overflow-hidden">
            <motion.p
              variants={wordVars}
              className="text-lg text-slate-400 max-w-lg leading-relaxed mb-6"
            >
              Advancing global manufacturing through high-performance moulding solutions and custom industrial components for critical operations.
            </motion.p>
          </div>

          <motion.div
            variants={wordVars}
            className="flex flex-wrap gap-4 mt-2"
          >
            <Magnetic>
              <Link 
                to="/contact"
                className="px-10 py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-widest text-xs rounded-sm shadow-[0_0_20px_rgba(234,88,12,0.3)] transition-all flex items-center"
              >
                Get Expert Quote
              </Link>
            </Magnetic>
            
            <Magnetic>
              <Link 
                to="/products"
                className="px-10 py-4 border border-white/20 hover:border-white/40 text-white font-bold uppercase tracking-widest text-xs rounded-sm bg-white/5 backdrop-blur-md transition-all flex items-center"
              >
                View Capabilities
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* 3D Visual - REMOVED */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative lg:col-span-5 h-[400px] sm:h-[500px] lg:h-[600px] w-full flex items-center"
        >
          <div className="w-full aspect-square relative z-10 flex rounded-2xl overflow-hidden bg-gradient-to-br from-orange-500/10 to-transparent border border-white/5 items-center justify-center">
             <img 
               src="/images/raj-rubber-logo.jpg" 
               alt="Raj Rubber Works" 
               className="w-1/2 h-1/2 object-contain opacity-50"
             />
          </div>
          
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-white/40">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} className="text-primary/70" />
        </motion.div>
      </motion.div>

    </section>
  );
}
