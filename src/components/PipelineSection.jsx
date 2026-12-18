import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function PipelineSection({
  id,
  code,
  isActive,
  isFirst = false,
  isLast = false,
  children,
}) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const inView = useInView(sectionRef, { once: true, amount: 0.15 });
  const [num, label] = code.split(' ');

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-labelledby={`${id}-label`}
      className={`relative scroll-mt-20 pl-7 sm:pl-10 ${
        isFirst ? 'pt-10 pb-16 sm:pt-14 sm:pb-24' : isLast ? 'py-16 sm:py-24' : 'py-14 sm:py-20'
      }`}
    >
      {/* Continuous 1px vertical pipeline rail */}
      <div
        aria-hidden="true"
        className={`absolute left-[9px] w-px bg-line sm:left-[11px] ${
          isFirst ? 'top-14 sm:top-[4.5rem]' : 'top-0'
        } ${isLast ? 'h-16 sm:h-24' : 'bottom-0'}`}
      />

      {/* Travelling pulse down the 1px pipeline line as section enters view */}
      {!prefersReducedMotion && !isLast && inView && (
        <motion.div
          aria-hidden="true"
          initial={{ top: isFirst ? '3.5rem' : '0%', opacity: 0 }}
          animate={{ top: '100%', opacity: [0, 0.95, 0.95, 0] }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute left-[8.5px] h-14 w-[2px] rounded-full bg-gradient-to-b from-transparent via-teal to-transparent sm:left-[10.5px]"
        />
      )}

      {/* Pipeline node */}
      <div
        aria-hidden="true"
        className={`absolute left-[5px] sm:left-[7px] ${
          isFirst ? 'top-[3.1rem] sm:top-[4.1rem]' : 'top-[4.1rem] sm:top-[6.1rem]'
        } flex items-center justify-center`}
      >
        <span
          className={`h-[9px] w-[9px] rounded-full border transition-all duration-300 ${
            isActive
              ? 'border-teal bg-teal shadow-[0_0_0_4px_rgba(53,208,186,0.16)]'
              : inView
              ? 'border-teal/70 bg-canvas'
              : 'border-line bg-canvas'
          }`}
        />
      </div>

      {/* Section mono label */}
      <div className="mb-6 flex items-center gap-3">
        <span
          id={`${id}-label`}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-widest uppercase"
        >
          <span className={isActive ? 'text-amber' : 'text-amber/80'}>{num}</span>
          <span className="text-muted">{label}</span>
        </span>
        <span className="h-px flex-1 bg-line/70" aria-hidden="true" />
      </div>

      {/* Section body */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={
          prefersReducedMotion || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }
        }
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </section>
  );
}
