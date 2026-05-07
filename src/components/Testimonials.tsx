import { motion } from 'framer-motion';
import { SpotlightCard } from './SpotlightCard';

const testimonials = [
  {
    text: "The precision of their rubber seals completely resolved our hydraulic leakage issues. Truly world-class engineering.",
    author: "Amit Sharma",
    role: "",
  },
  {
    text: "Raj Rubber Works provided custom damping components that outperformed our European suppliers by 40% in stress tests.",
    author: "Sanjay Patel",
    role: "",
  },
  {
    text: "Reliable, extremely precise, and exceptional material knowledge. They are our sole supplier for critical gaskets.",
    author: "Rajesh Malhotra",
    role: "",
  },
  {
    text: "Their rapid prototyping and tooling capabilities helped us launch our new turbine line 3 months ahead of schedule.",
    author: "Vikram Mehra",
    role: "",
  },
  {
    text: "We transferred all our labour job works to them. The consistency and finishing quality is unmatched in the industry.",
    author: "Anil Deshmukh",
    role: "",
  }
];

export function Testimonials() {
  // Duplicate array to create seamless loop
  const seamlessTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-24 bg-[#0A0A0B] border-t border-white/5 overflow-hidden flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full mb-16 text-center">
        <h2 className="text-3xl font-black uppercase text-white tracking-widest">
          Trusted by <span className="text-orange-500">Global Innovators</span>
        </h2>
      </div>

      <div className="relative w-full flex">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0A0A0B] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0A0A0B] to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex gap-6 w-[200vw]"
        >
          {seamlessTestimonials.map((t, idx) => (
            <div 
              key={idx} 
              className="w-[400px] sm:w-[500px] shrink-0 h-full"
            >
              <SpotlightCard className="h-full p-8 lg:p-10 border border-white/5">
                <svg className="w-10 h-10 text-orange-500/20 mb-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-lg lg:text-xl text-slate-300 font-light leading-relaxed mb-8">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                  <div className="w-12 h-12 bg-[#020202] rounded-sm flex items-center justify-center font-bold text-orange-500">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-bold uppercase tracking-wider text-sm">{t.author}</h4>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
