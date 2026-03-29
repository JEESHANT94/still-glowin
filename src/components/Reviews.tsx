import { motion } from 'motion/react';
import { REVIEWS } from '@/src/lib/constants';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.h2 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="font-serif italic text-4xl md:text-6xl text-brand-dark mb-20 text-center"
        >
          Real Clients. Real Results.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-10 rounded-[2rem] shadow-sm border border-brand-dark/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex text-brand-gold mb-6">
                  {"★★★★★".split("").map((s, j) => <span key={j}>{s}</span>)}
                </div>
                <p className="font-serif italic text-xl text-brand-dark leading-relaxed mb-8">
                  "{review.quote}"
                </p>
              </div>
              <div className="text-sm font-bold uppercase tracking-widest text-brand-text">
                — {review.author}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-20 flex flex-col items-center gap-4"
        >
          <div className="bg-brand-muted/30 px-6 py-3 rounded-full border border-brand-gold/20 flex items-center gap-3">
            <span className="text-brand-gold text-xl font-bold">⭐ 5.0</span>
            <span className="text-brand-dark font-medium text-sm tracking-wide">Average · 6 Reviews on Google</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
