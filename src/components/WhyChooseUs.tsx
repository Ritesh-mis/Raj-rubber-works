import { motion } from 'framer-motion';
import { Target, Search, Timer, Wrench, ShieldCheck, Award } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

const benefits = [
  { icon: <Target />, title: 'High Precision', desc: 'Tolerance controlled manufacturing for the most demanding applications.' },
  { icon: <ShieldCheck />, title: 'Durable Materials', desc: 'Premium grade elastomers designed to withstand extreme environments.' },
  { icon: <Timer />, title: 'Fast Delivery', desc: 'Optimized production lines ensuring on-time delivery globally.' },
  { icon: <Wrench />, title: 'Custom Solutions', desc: 'Bespoke compounding and moulding tailored to your exact specs.' },
  { icon: <Search />, title: 'Quality Assured', desc: 'Rigorous multi-stage QA processes and ISO certified operations.' },
  { icon: <Award />, title: 'Experienced Team', desc: 'Decades of domain expertise spanning complex material science.' },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 lg:py-32 bg-[#0A0A0B] border-t border-white/5 relative overflow-hidden">
      <div className="absolute right-0 top-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/5 via-[#0A0A0B] to-[#0A0A0B] opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-8 bg-orange-500"></div>
            <span className="uppercase tracking-[0.2em] text-xs font-mono text-orange-500">The Raj Rubber Advantage</span>
            <div className="h-[1px] w-8 bg-orange-500"></div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight uppercase tracking-tighter">
            Why industry leaders <br/>
            <span className="text-slate-500">partner with us.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="h-full"
            >
              <SpotlightCard className="h-full p-8 group">
                <div className="w-12 h-12 rounded-full bg-[#0D0E11] flex items-center justify-center text-slate-500 group-hover:text-orange-500 group-hover:scale-110 transition-all duration-300 border border-white/10 mb-6 relative z-10">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{benefit.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed relative z-10">{benefit.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
