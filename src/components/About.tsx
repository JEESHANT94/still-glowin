import { motion } from 'motion/react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/5] rounded-[3rem] bg-gradient-to-tr from-brand-gold/20 via-brand-muted to-brand-gold/10 relative overflow-hidden shadow-2xl flex items-center justify-center p-12">
              <img 
                src="https://api.dicebear.com/7.x/lorelei/svg?seed=VidhiArtist&backgroundColor=transparent" 
                alt="Vidhi - Still Glowin Artist Illustration" 
                className="w-full h-full object-contain drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
              {/* Soft Grain Overlay */}
              <div className="absolute inset-0 grain opacity-20" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-gold rounded-full blur-[60px] opacity-20" />
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.15 } }
            }}
            className="order-1 lg:order-2"
          >
            <motion.h2 
              variants={fadeUp}
              className="font-serif italic text-4xl md:text-6xl text-brand-dark mb-8"
            >
              Meet Your Nail Artist
            </motion.h2>
            
            <motion.div variants={fadeUp} className="space-y-6 text-brand-text text-lg leading-relaxed">
              <p>
                Still Glowin is a home nail studio in Kitchener, Ontario — built on one belief: you deserve salon-quality results in a space that feels good to be in.
              </p>
              <p>
                Every appointment with Vidhi is personal, unhurried, and completely focused on you. Whether it's your first set of extensions or a regular refresh — you'll leave obsessed.
              </p>
            </motion.div>

            <motion.p 
              variants={fadeUp}
              className="mt-10 font-serif italic text-2xl text-brand-gold"
            >
              "Still Glowin — because you deserve to."
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
