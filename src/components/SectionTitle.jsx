import { motion } from 'framer-motion';

export default function SectionTitle({
  eyebrow,
  lead,
  accent,
  subtitle,
  className = 'text-2xl sm:text-3xl',
}) {
  const leadWords = (lead || '').trim().split(/\s+/).filter(Boolean);

  return (
    <div>
      {eyebrow && (
        <div className="overflow-hidden">
          <motion.span
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-1.5 inline-block text-[11px] font-bold tracking-[0.2em] text-[#D8D0E8] uppercase"
          >
            {eyebrow}
          </motion.span>
        </div>
      )}

      <h2
        className={`font-display flex flex-wrap items-baseline gap-x-2.5 font-extrabold tracking-tight text-[#FFFBF2] ${className}`}
      >
        {leadWords.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden py-0.5">
            <motion.span
              initial={{ y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.52,
                delay: idx * 0.065,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
        {accent && (
          <span className="inline-block overflow-hidden py-0.5 pr-1.5">
            <motion.span
              initial={{ y: '110%', opacity: 0 }}
              whileInView={{ y: '0%', opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{
                duration: 0.58,
                delay: leadWords.length * 0.065 + 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-accent-italic text-heritage-gradient inline-block font-bold"
            >
              {accent}
            </motion.span>
          </span>
        )}
      </h2>

      {subtitle && (
        <div className="mt-1.5 overflow-hidden">
          <motion.p
            initial={{ y: '100%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 0.48,
              delay: leadWords.length * 0.065 + 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-xs font-medium text-[#D8D0E8] sm:text-sm"
          >
            {subtitle}
          </motion.p>
        </div>
      )}
    </div>
  );
}
