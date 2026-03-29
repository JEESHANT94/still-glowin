import { motion } from 'motion/react';
import { FEATURES } from '@/src/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-brand-dark text-white overflow-hidden relative">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 blur-[120px] rounded-full -mr-48 -mt-48" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.h2 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="font-serif italic text-4xl md:text-6xl text-brand-gold mb-20 text-center md:text-left"
        >
          The Still Glowin Difference
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-6"
            >
              <div className="text-4xl">{feature.icon}</div>
              <div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-brand-muted/60 leading-relaxed max-w-md">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
