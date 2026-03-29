import { motion } from 'motion/react';

export default function TrustStrip() {
  const items = [
    "✦ 5.0 Stars on Google",
    "✦ 6 Five-Star Reviews",
    "✦ Kitchener Home Studio",
    "✦ Long-Lasting Gel",
    "✦ Custom Nail Art",
  ];

  return (
    <div className="bg-brand-muted py-6 overflow-hidden border-y border-brand-dark/5">
      <motion.div 
        animate={{ x: [0, -1000] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex whitespace-nowrap gap-12 items-center"
      >
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span 
            key={i} 
            className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-brand-dark/60"
          >
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
