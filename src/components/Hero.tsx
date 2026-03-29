import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
  }
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden grain">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.15 } }
          }}
          className="relative z-10"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-2 text-brand-gold font-medium tracking-widest text-xs uppercase mb-6">
            <span className="text-lg">✦</span> Kitchener's Home Nail Studio
          </motion.div>
          
          <motion.h1 
            variants={fadeUp}
            className="font-serif italic text-fluid-h1 leading-[0.9] text-brand-dark mb-8"
          >
            Nails That Outlast <br /> the Moment.
          </motion.h1>
          
          <motion.p 
            variants={fadeUp}
            className="text-brand-text text-lg md:text-xl max-w-lg mb-10 leading-relaxed"
          >
            Premium gel extensions & custom nail art, crafted in a cozy private studio in Kitchener.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <a 
              href="tel:2268999597"
              className="bg-brand-dark text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-brand-gold transition-all duration-300 shadow-xl shadow-brand-dark/10"
            >
              Book Your Appointment <ArrowRight size={18} />
            </a>
            <a 
              href="#services"
              className="px-8 py-4 rounded-full font-medium text-brand-dark border border-brand-dark/10 hover:border-brand-gold hover:text-brand-gold transition-all duration-300"
            >
              Explore Services ↓
            </a>
          </motion.div>

          <motion.div 
            variants={fadeUp}
            className="mt-16 flex items-center gap-3 bg-white/50 backdrop-blur-sm border border-white/20 w-fit p-3 rounded-2xl shadow-sm"
          >
            <div className="flex text-brand-gold">
              {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
            </div>
            <span className="text-sm font-medium text-brand-dark">5.0 · 6 Five-Star Reviews</span>
          </motion.div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative aspect-[4/5] lg:aspect-square"
        >
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="w-full h-full rounded-[2rem] bg-gradient-to-br from-brand-muted to-brand-gold/20 relative overflow-hidden shadow-2xl"
          >
            {/* Animated Person Illustration */}
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <img 
                src="https://api.dicebear.com/7.x/lorelei/svg?seed=StillGlowinHero&backgroundColor=transparent" 
                alt="Still Glowin Hero Illustration" 
                className="w-full h-full object-contain drop-shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Soft Glow */}
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-brand-gold/30 blur-[100px] rounded-full" />
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-brand-muted/50 blur-[100px] rounded-full" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
