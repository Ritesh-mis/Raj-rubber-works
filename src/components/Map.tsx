import { motion } from 'framer-motion';

export function Map() {
  return (
    <section id="map" className="py-24 lg:py-32 bg-[#0A0A0B] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="h-[1px] w-12 bg-orange-500"></span>
              <span className="uppercase tracking-[0.5em] text-xs font-bold text-orange-500">Location</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-white leading-[0.9] uppercase tracking-tighter">
              Visit our <br/>
              <span className="text-slate-500">manufacturing unit.</span>
            </h2>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-white/10"
        >
          <iframe
            src="https://www.google.com/maps?q=002+Adarsh+Industrial+estate,+Gavaraipada,+Vasai+East,+Near+Hanuman+mandir+-+401208&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Raj Rubber Works Location"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
