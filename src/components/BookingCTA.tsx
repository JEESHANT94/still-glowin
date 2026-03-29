import { motion } from 'motion/react';
import { MapPin, Phone, Clock, MessageSquare } from 'lucide-react';
import { CONTACT } from '@/src/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function BookingCTA() {
  return (
    <section className="py-24 md:py-32 bg-brand-dark text-white relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-64 bg-brand-gold/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.h2 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="font-serif italic text-4xl md:text-7xl text-brand-gold mb-8"
        >
          Ready to Glow?
        </motion.h2>
        
        <motion.p 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-brand-muted/60 text-lg md:text-xl max-w-2xl mx-auto mb-16"
        >
          Spots fill up fast. Book today and treat yourself to nails you'll be proud of.
        </motion.p>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-4xl mx-auto"
        >
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10">
            <MapPin className="text-brand-gold" size={24} />
            <span className="text-sm font-medium">{CONTACT.address}</span>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10">
            <Phone className="text-brand-gold" size={24} />
            <span className="text-sm font-medium">{CONTACT.phone}</span>
          </div>
          <div className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-white/5 border border-white/10">
            <Clock className="text-brand-gold" size={24} />
            <span className="text-sm font-medium">{CONTACT.hours}</span>
          </div>
        </motion.div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="flex flex-wrap justify-center gap-6"
        >
          <a 
            href={`tel:${CONTACT.phone.replace(/\D/g, '')}`}
            className="bg-brand-gold text-brand-dark px-10 py-5 rounded-full font-bold text-lg hover:bg-white transition-all duration-300 shadow-2xl shadow-brand-gold/20 flex items-center gap-3"
          >
            <Phone size={20} /> Call to Book →
          </a>
          <a 
            href="#"
            className="px-10 py-5 rounded-full font-bold text-lg border border-white/20 hover:bg-white/10 transition-all duration-300 flex items-center gap-3"
          >
            <MessageSquare size={20} /> Send a Message
          </a>
        </motion.div>
      </div>
    </section>
  );
}
