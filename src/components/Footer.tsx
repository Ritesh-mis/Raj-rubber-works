import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Twitter, Linkedin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const menuLinks = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Manufacturing Capabilities', path: '/products' },
  { label: 'Contact', path: '/contact' }
];

export function Footer() {
  return (
    <footer className="bg-[#0D0E11] border-t border-white/5 pt-24 pb-8 overflow-hidden relative">
      {/* Animated Glow Line */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/5 overflow-hidden">
        <motion.div 
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="w-1/3 h-full bg-gradient-to-r from-transparent via-orange-500 to-transparent"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20 relative z-10">
          
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 flex items-center justify-center overflow-hidden rounded-sm bg-white">
                <img src="/images/raj-rubber-logo.jpg" alt="Raj Rubber Works Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold tracking-[0.2em] text-lg leading-none text-white">
                RAJ RUBBER
              </span>
            </div>
            <p className="text-slate-400 text-sm font-light leading-relaxed mb-6">
              Engineering premium rubber solutions for the world's most demanding industries since 2017.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/918691927774" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:bg-green-600 hover:text-white transition-all" title="WhatsApp">
                <MessageCircle size={18} />
              </a>
              <a href="https://www.linkedin.com/in/raj-rubber-works-472984149/" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-500 hover:bg-blue-700 hover:text-white transition-all" title="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-sans text-xs uppercase tracking-widest font-bold mb-6">Menu</h4>
            <ul className="space-y-4">
              {menuLinks.map(link => (
                <li key={link.label}>
                  <Link to={link.path} className="text-slate-400 hover:text-slate-200 text-sm transition-colors tracking-wide">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-sans text-xs uppercase tracking-widest font-bold mb-6">Capabilities</h4>
            <ul className="space-y-4">
              {['Custom Moulding', 'Industrial Parts', 'Rubber Gaskets', 'Extrusion Profiles', 'Labour Job Works'].map(link => (
                <li key={link}>
                  <Link to="/products" className="text-slate-400 hover:text-slate-200 text-sm transition-colors tracking-wide">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 relative z-10">
          <p className="text-slate-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Raj Rubber Works. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>

      {/* Massive Background Text */}
      <h1 className="absolute -bottom-8 lg:-bottom-16 left-0 right-0 text-center text-[15vw] font-black text-white/[0.01] tracking-tighter pointer-events-none select-none">
        RAJ RUBBER
      </h1>
    </footer>
  );
}
