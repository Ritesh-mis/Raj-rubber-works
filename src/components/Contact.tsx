import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';

export function Contact() {
  const handleSMSSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const company = formData.get('company');
    const message = formData.get('message');

    // Format the message for SMS
    const smsMessage = `Inquiry: ${name} from ${company}. Requirement: ${message}`;
    
    // Create the SMS URL
    const smsUrl = `sms:+917058740913?body=${encodeURIComponent(smsMessage)}`;
    
    window.location.href = smsUrl;
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#0A0A0B] border-t border-white/5 relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <span className="h-[1px] w-12 bg-orange-500"></span>
              <span className="uppercase tracking-[0.5em] text-xs font-bold text-orange-500">Get In Touch</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-black text-white mb-8 leading-[0.9] uppercase tracking-tighter">
              Let's build something <br/>
              <span className="text-slate-500">extraordinary.</span>
            </h2>
            <p className="text-slate-400 mb-12 max-w-md text-lg font-light leading-relaxed">
              Whether you need custom moulding, robust industrial parts, or have specialized labour job requirements, our engineering team is ready to assist.
            </p>

            <div className="space-y-6">
              <SpotlightCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1 uppercase tracking-widest text-sm">Corporate Headquarters & Plant</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">002 Adarsh Industrial estate, Gavaraipada<br/>Vasai East, Near Hanuman mandir - 401208</p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1 uppercase tracking-widest text-sm">Direct Line</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">+91 70587 40913 <br/> +91 86919 27774</p>
                  </div>
                </div>
              </SpotlightCard>

              <SpotlightCard className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500 shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1 uppercase tracking-widest text-sm">Email inquiries</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">rajrubberworksdotcom@gmail.com</p>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="h-full"
          >
            <SpotlightCard className="h-full p-8 lg:p-12 relative overflow-hidden">
              <h3 className="text-2xl font-black uppercase tracking-widest text-white mb-8 border-b border-white/10 pb-6 relative z-10">Request a Quote</h3>
              <form 
                onSubmit={handleSMSSubmit}
                className="space-y-6 relative z-10"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-slate-500 mb-3 font-bold">First Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full bg-[#0A0A0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-mono text-sm" 
                      placeholder="Enter your name" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-slate-500 mb-3 font-bold">Company</label>
                    <input 
                      type="text" 
                      name="company"
                      className="w-full bg-[#0A0A0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-mono text-sm" 
                      placeholder="Corp Inc." 
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-3 font-bold">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full bg-[#0A0A0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all font-mono text-sm" 
                    placeholder="name@example.com" 
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-slate-500 mb-3 font-bold">Requirement Details</label>
                  <textarea 
                    name="message"
                    rows={4} 
                    required
                    className="w-full bg-[#0A0A0B] border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all resize-none font-mono text-sm" 
                    placeholder="Describe your product specifications..."
                  ></textarea>
                </div>
                
                <div className="pt-4 flex items-center justify-between gap-4">
                  <button 
                    type="submit"
                    className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold uppercase tracking-widest text-sm py-4 rounded-sm flex items-center justify-center gap-3 transition-all group"
                  >
                    Submit Inquiry
                    <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                  <a 
                    href="https://wa.me/918691927774" 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex-shrink-0 w-14 h-14 bg-[#25D366]/10 hover:bg-[#25D366] text-[#25D366] hover:text-white rounded-sm border border-[#25D366]/20 flex items-center justify-center transition-all group" title="Chat on WhatsApp (+91 86919 27774)"
                  >
                    <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
                  </a>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
