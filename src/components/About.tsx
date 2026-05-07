import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';

function Counter({ from, to, duration = 2, suffix = "" }: { from: number, to: number, duration?: number, suffix?: string }) {
  const [count, setCount] = useState(from);
  const nodeRef = useRef(null);
  const isInView = useInView(nodeRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing function (easeOutExpo)
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      setCount(Math.floor(easeProgress * (to - from) + from));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);

    return () => cancelAnimationFrame(animationFrame);
  }, [from, to, duration, isInView]);

  return (
    <span ref={nodeRef} className="text-4xl lg:text-5xl font-black text-white">
      {count}<span className="text-orange-500 font-bold">{suffix}</span>
    </span>
  );
}

const stats = [
  { label: 'Years of Expertise', value: 10, suffix: '+' },
  { label: 'Global Clients', value: 20, suffix: '+' },
  { label: 'Products Developed', value: 500, suffix: '+' },
  { label: 'Industries Served', value: 10, suffix: '+' },
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-[#0A0A0B] relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="h-[1px] w-12 bg-orange-500"></span>
              <span className="uppercase tracking-[0.5em] text-xs font-bold text-orange-500">About Us</span>
            </div>
            
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 leading-[0.9] uppercase tracking-tighter">
              Forging the future of <br/>
              <span className="text-slate-500">industrial rubber.</span>
            </h2>
            
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                We are manufacturing and supplying quality Rubber components and also we are into service provider company and Labour job. We specialise in manufacturing customized Rubber Products as per customers' Drawings. We follow a very good class Standard for Manufacturing and supplying of rubber goods.
              </p>
              <p>
                Specialize in the manufacturing of rubber in crafting a diverse range of high-quality products including washers, grommets, bushes, gaskets, O-Rings and rubber bellows.
              </p>
              <div className="pt-6 border-t border-white/5">
                <h4 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Our Vision</h4>
                <p className="text-slate-300 italic">
                  "Our vision is to provide the rubber manufacturing with high-quality products to the clients."
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Core Products</h4>
                  <ul className="text-sm space-y-2 text-slate-500 list-disc list-inside">
                    <li>Natural rubber moulded products</li>
                    <li>Rubber Component</li>
                    <li>Tiles Rubber Mould</li>
                    <li>Rubber Washer</li>
                    <li>Viton Rubber O Ring</li>
                    <li>Concrete Cover Block Rubber</li>
                    <li>Silicone candle mould</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Machinery Fleet</h4>
                  <ul className="text-sm space-y-2 text-slate-500">
                    <li className="flex flex-col">
                      <span className="text-slate-300 font-bold">12 X 12 - (4 Machines)</span>
                      <span className="text-[10px]">Gap: 6 to 8 inch</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-slate-300 font-bold">14 X 14 - (3 Machines)</span>
                      <span className="text-[10px]">Gap: 6 to 8 inch</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-slate-300 font-bold">16 X 16 - (2 Machines)</span>
                      <span className="text-[10px]">Gap: 10 to 12 inch</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1,2,3].map((i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-2 border-[#151619] bg-slate-700 flex items-center justify-center overflow-hidden">
                    <img src={`https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=100&h=100`} alt="Team" className="w-full h-full object-cover opacity-60" />
                  </div>
                ))}
                <div className="w-12 h-12 rounded-full border-2 border-[#151619] bg-orange-600 flex items-center justify-center text-xs font-bold text-white z-10">
                  +50
                </div>
              </div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">
                Expert Engineers <br/>& Technicians
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 lg:gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                className="h-full"
              >
                <SpotlightCard className="h-full p-8 flex flex-col justify-center items-center text-center">
                  <div className="mb-2 relative z-10">
                    <Counter from={0} to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-500 font-bold relative z-10">
                    {stat.label}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
