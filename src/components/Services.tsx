import { motion } from 'motion/react';
import { SERVICES } from '@/src/lib/constants';
import { Sparkles, Footprints, Droplets } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

const iconMap: Record<string, any> = {
  nail: Sparkles,
  polish: Droplets,
  foot: Footprints,
};

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="font-serif italic text-4xl md:text-6xl text-brand-dark mb-6"
          >
            What We Do Best
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-brand-text max-w-xl mx-auto text-lg"
          >
            Every set is crafted with care, built to last, and designed to turn heads.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="group bg-white p-10 rounded-[2rem] shadow-sm hover:shadow-xl hover:shadow-brand-gold/5 transition-all duration-500 relative overflow-hidden border border-brand-dark/5"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-gold/20 group-hover:bg-brand-gold transition-colors duration-500" />
                
                <div className="w-14 h-14 bg-brand-bg rounded-2xl flex items-center justify-center text-brand-gold mb-8 group-hover:scale-110 transition-transform duration-500">
                  <Icon size={28} strokeWidth={1.5} />
                </div>
                
                <h3 className="text-xl font-semibold text-brand-dark mb-4">{service.title}</h3>
                <p className="text-brand-text leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>

        <motion.p 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center mt-16 font-serif italic text-brand-gold text-lg"
        >
          "Custom nail art available — mention during booking."
        </motion.p>
      </div>
    </section>
  );
}
