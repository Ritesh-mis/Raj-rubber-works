import { motion } from 'framer-motion';
import { Settings, Hexagon, Circle, Shield, Layers, Wrench } from 'lucide-react';
import { Magnetic } from './Magnetic';
import { Link } from 'react-router-dom';

const products = [
  {
    title: "Rubber O'Ring",
    description: "Rubber O Ring Seal. We are involved in offering a wide range of O-rings. and Our firm is a renowned enterprise involved in manufacturing and supplying high quality.",
    icon: <Circle size={32} strokeWidth={1.5} />,
    image: '/images/ruber-oring.jpg'
  },
  {
    title: 'Silicone Rings',
    description: 'High-grade silicone rings designed for flexibility and durability in medical and food-grade applications.',
    icon: <Circle size={32} strokeWidth={1.5} />,
    image: '/images/silicone-ring.jpg'
  },
  {
    title: 'Pressure Cooker Gaskets',
    description: 'Precision-moulded sealing gaskets for domestic and industrial pressure cookers, ensuring safety and longevity.',
    icon: <Shield size={32} strokeWidth={1.5} />,
    image: '/images/pressure cooker gasket.jpg'
  },
  {
    title: 'Silicone Products',
    description: 'A diverse range of custom-moulded silicone components for various industrial and consumer needs.',
    icon: <Layers size={32} strokeWidth={1.5} />,
    image: '/images/silicone-poduct.jpg'
  },
  {
    title: 'Metal Rubber Rings',
    description: 'Advanced metal-bonded rubber rings for high-pressure industrial sealing and vibration damping.',
    icon: <Hexagon size={32} strokeWidth={1.5} />,
    image: '/images/Metal-rubber-ring.jpg'
  },
  {
    title: 'Silicone Candle Moulds',
    description: 'Intricately designed silicone moulds for creative candle making and artisanal crafts.',
    icon: <Settings size={32} strokeWidth={1.5} />,
    image: '/images/silicone-candle-moulde.jpg'
  },
  {
    title: 'Silicone Keychains',
    description: 'Customizable and durable silicone keychains for branding and personal use.',
    icon: <Hexagon size={32} strokeWidth={1.5} />,
    image: '/images/silicone-keychain.jpg'
  },
  {
    title: 'Silicone Spoons',
    description: 'Heat-resistant, food-grade silicone spoons designed for modern kitchens and ergonomic handling.',
    icon: <Wrench size={32} strokeWidth={1.5} />,
    image: '/images/silicon spoon.jpg'
  },
  {
    title: 'Concrete Lock Rubber',
    description: 'Heavy-duty rubber locking systems for concrete structures, providing secure and durable industrial sealing.',
    icon: <Shield size={32} strokeWidth={1.5} />,
    image: '/images/concrate-lock-rubber.jpg'
  },
  {
    title: 'Yoga & Fitness Equipment',
    description: 'Premium rubber components for fitness equipment, ensuring grip, durability, and comfort for athletes.',
    icon: <Settings size={32} strokeWidth={1.5} />,
    image: '/images/still-life-yoga-equipment.jpg'
  },
  {
    title: 'Precision Industrial Components',
    description: 'Specialized rubber parts manufactured to exact specifications for high-tech industrial machinery.',
    icon: <Layers size={32} strokeWidth={1.5} />,
    image: '/images/33055.jpg'
  }
];

export function Products() {
  return (
    <section id="products" className="py-24 lg:py-32 bg-[#020202]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="h-[1px] w-12 bg-orange-500"></span>
              <span className="uppercase tracking-[0.5em] text-xs font-bold text-orange-500">Capabilities</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 leading-[0.9] uppercase tracking-tighter">
              A comprehensive suite of <br/>
              <span className="text-slate-500">manufacturing solutions.</span>
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="hidden md:block pb-10"
          >
            <Magnetic>
              <Link
                to="/contact"
                className="inline-flex px-10 py-4 border border-white/20 hover:border-white/40 text-white font-bold uppercase tracking-widest text-xs rounded-sm bg-white/5 backdrop-blur-md transition-all"
              >
                Request Catalog
              </Link>
            </Magnetic>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative h-[400px] rounded-2xl overflow-hidden bg-[#151619]"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-[#0A0A0B]/60 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-orange-500 transition-colors uppercase tracking-widest">
                    {product.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    {product.description}
                  </p>
                </div>
              </div>
              
              {/* Glowing Border effect */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500/50 transition-colors duration-300 rounded-2xl pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
