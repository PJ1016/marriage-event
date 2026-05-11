import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  light = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center space-y-2 mb-8 md:mb-16"
    >
      {eyebrow && (
        <p
          className={`text-xs tracking-[0.3em] uppercase font-sans ${
            light ? 'text-[#c9a96e]' : 'text-[#c9a96e]'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-4xl md:text-5xl lg:text-6xl font-light leading-tight ${
          light ? 'text-white' : 'text-[#3d2c1e]'
        }`}
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`max-w-xl mx-auto text-base leading-relaxed ${
            light ? 'text-white/90' : 'text-[#6b5744]'
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="flex items-center justify-center gap-3 pt-2">
        <span
          className={`h-px w-12 ${light ? 'bg-white/40' : 'bg-[var(--telugu-gold)]/60'}`}
        />
        <span className="text-[var(--telugu-gold)] text-lg">✦</span>
        <span
          className={`h-px w-12 ${light ? 'bg-white/40' : 'bg-[var(--telugu-gold)]/60'}`}
        />
      </div>
    </motion.div>
  );
}
