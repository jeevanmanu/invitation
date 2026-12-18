import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { couple } from '../config'

export const Reveal = ({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
)

export const Divider = ({ className = 'text-gold' }: { className?: string }) => (
  <div aria-hidden className={`flex items-center justify-center gap-3 ${className}`}>
    <span className="h-px w-16 bg-current opacity-50" /><span className="size-1.5 rotate-45 bg-current" /><span className="h-px w-16 bg-current opacity-50" />
  </div>
)

export const Monogram = ({ className = '' }: { className?: string }) => (
  <span className={`font-script leading-none ${className}`} aria-label={`${couple.groom.short} and ${couple.bride.short}`}>
    {couple.groom.initial}<span className="mx-[.08em] text-[.55em]">&amp;</span>{couple.bride.initial}
  </span>
)

export const Atmosphere = ({ petals = 12, sparks = 16 }: { petals?: number; sparks?: number }) => (
  <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
    {Array.from({ length: petals }, (_, i) => (
      <i key={'p' + i} className="petal" style={{ left: `${(i * 37) % 100}%`, width: 10 + (i % 4) * 3, height: 10 + (i % 4) * 3, animationDuration: `${13 + (i % 5) * 3}s`, animationDelay: `-${(i * 2.3) % 17}s` }} />
    ))}
    {Array.from({ length: sparks }, (_, i) => (
      <i key={'s' + i} className="spark" style={{ left: `${(i * 53 + 7) % 100}%`, top: `${(i * 29 + 11) % 100}%`, width: 3 + (i % 3), height: 3 + (i % 3), animationDuration: `${4 + (i % 5)}s`, animationDelay: `-${i % 6}s` }} />
    ))}
  </div>
)
