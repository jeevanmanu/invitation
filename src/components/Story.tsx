import { useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { couple, invitation, story } from '../config'
import { photo } from '../photos'
import { Atmosphere, Divider, Monogram, Reveal } from './ui'
import floralTop from '../assets/floral-top.webp'
import floralBottom from '../assets/floral-bottom.webp'
import ganesha from '../assets/ganesha.webp'

const rise = (delay: number) => ({ initial: { opacity: 0, y: 26, filter: 'blur(6px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { duration: 1.3, delay } })

function Arch({ name, label, initials }: { name: string; label: string; initials: React.ReactNode }) {
  const src = photo(name)
  return (
    <div className="group relative mx-auto aspect-[4/5] w-full max-w-sm rounded-t-full border border-gold/50 p-2">
      <div className="relative h-full w-full overflow-hidden rounded-t-full" style={{ background: 'linear-gradient(175deg, #f3ddd8, #efe3d3 55%, #e7cfc4)' }}>
        {src
          ? <motion.img src={src} alt={label} className="h-full w-full object-cover object-top transition-transform duration-[1600ms] group-hover:scale-105" initial={{ scale: 1.25 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} />
          : <div className="flex h-full flex-col items-center justify-center gap-5 transition-transform duration-[1600ms] group-hover:scale-105">
              <img src={floralTop} alt="" className="absolute -right-2 top-[18%] w-2/5 mix-blend-multiply opacity-80" />
              <img src={floralBottom} alt="" className="absolute -left-2 bottom-0 w-2/5 mix-blend-multiply opacity-80" />
              {initials}
            </div>}
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <section id="invitation" className="paper relative overflow-hidden">
      <div data-parallax className="pointer-events-none absolute inset-0">
        <img src={floralTop} alt="" className="absolute -top-2 right-0 w-36 mix-blend-multiply md:w-72" />
        <img src={floralBottom} alt="" className="absolute bottom-[8%] left-0 w-32 mix-blend-multiply md:w-64" />
      </div>
      <Atmosphere petals={9} sparks={10} />
      <div className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-[1.15fr_.85fr]">
        <div className="text-center">
          <motion.img {...rise(0.2)} src={ganesha} alt="Lord Ganesha" className="mx-auto h-16" />
          <motion.p {...rise(0.5)} className="mt-7 font-serif text-xl italic md:text-2xl">{invitation.opening}</motion.p>
          <motion.p {...rise(0.8)} className="mt-6 text-xs uppercase tracking-[.4em] text-gold">We</motion.p>
          <h1 className="mt-2">
            <motion.span {...rise(1)} className="foil block font-script text-6xl leading-[1.15] sm:text-7xl md:text-8xl">{couple.groom.name}</motion.span>
            <motion.span {...rise(1.3)} className="block font-serif text-3xl italic">&amp;</motion.span>
            <motion.span {...rise(1.6)} className="foil block font-script text-7xl leading-[1.15] md:text-8xl">{couple.bride.name}</motion.span>
          </h1>
          <motion.div {...rise(2)} className="mx-auto mt-6 max-w-lg space-y-3 font-serif text-xl leading-relaxed">
            {invitation.lines.map(l => <p key={l}>{l}</p>)}
          </motion.div>
          <motion.div {...rise(2.4)} className="mt-9">
            <Divider />
            <p className="mt-5 font-serif text-2xl font-medium md:text-3xl">{invitation.dates}</p>
            <p className="mt-2 text-xs uppercase tracking-[.35em] text-gold">{invitation.places}, Kerala</p>
          </motion.div>
        </div>
        <motion.div {...rise(1.2)}>
          <Arch name="couple" label={`${couple.groom.short} and ${couple.bride.short}`} initials={<Monogram className="foil relative text-8xl md:text-9xl" />} />
        </motion.div>
      </div>
      <ChevronDown aria-hidden className="absolute bottom-4 left-1/2 -ml-3 animate-bounce text-gold max-lg:hidden" />
    </section>
  )
}

export function Couple() {
  return (
    <section id="couple" className="relative bg-beige px-6 py-24 md:py-32">
      <Reveal className="text-center">
        <p className="text-xs uppercase tracking-[.4em] text-gold">Meet us</p>
        <h2 className="mt-3 font-serif text-4xl italic md:text-6xl">Two Hearts, One Beautiful Journey</h2>
        <Divider className="mt-6 text-gold" />
      </Reveal>
      <div className="mx-auto mt-16 grid max-w-5xl gap-20 md:grid-cols-2 md:gap-14">
        {(['groom', 'bride'] as const).map((k, i) => {
          const p = couple[k]
          return (
            <Reveal key={k} delay={i * 0.15} className={`text-center ${i ? 'md:mt-24' : ''}`}>
              <div className="relative">
                {/* the trigger sits on the unclipped parent: a fully clipped element never counts as in view */}
                <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.05 }}><motion.div variants={{ hide: { clipPath: 'inset(100% 0 0 0)' }, show: { clipPath: 'inset(0% 0 0 0)' } }} transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}>
                  <Arch name={k} label={p.name} initials={<span className="foil relative font-script text-[9rem] leading-none">{p.initial}</span>} />
                </motion.div></motion.div>
              </div>
              <p className="mt-8 text-xs uppercase tracking-[.35em] text-gold">{p.role} · {p.from}</p>
              <h3 className="mt-2 font-script text-5xl">{p.name}</h3>
              <p className="mx-auto mt-4 max-w-sm font-serif text-xl leading-relaxed">{p.intro}</p>
              {p.hobbies && <p className="mt-3 text-sm tracking-wider">{p.hobbies}</p>}
              <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-white/70 bg-white/45 p-6 text-sm leading-relaxed backdrop-blur">
                <p className="font-normal">{p.parents}</p>
                <p className="mt-1 opacity-80">{p.home}</p>
                <Divider className="my-4 text-gold" />
                <p className="text-[11px] uppercase tracking-[.25em] text-gold">{k === 'groom' ? 'Grandson of' : 'Granddaughter of'}</p>
                {p.grandparents.map(g => <p key={g} className="mt-2 font-serif text-base italic">{g}</p>)}
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}

export function Story() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] })
  return (
    <section id="story" className="relative overflow-hidden px-6 py-24 text-beige md:py-32" style={{ background: 'linear-gradient(180deg, #4a101d, #360b14)' }}>
      <Atmosphere petals={7} sparks={18} />
      <Reveal className="relative text-center">
        <p className="text-xs uppercase tracking-[.4em] text-gold-light">Our love story</p>
        <h2 className="mt-3 font-serif text-4xl italic md:text-6xl">How forever begins</h2>
      </Reveal>
      <div ref={ref} className="relative mx-auto mt-16 max-w-4xl">
        <div className="absolute bottom-0 left-3 top-0 w-px bg-gold-light/15 md:left-1/2" />
        <motion.div className="absolute bottom-0 left-3 top-0 w-px origin-top bg-gold-light md:left-1/2" style={{ scaleY: scrollYProgress }} />
        <ol className="space-y-16">
          {story.map((s, i) => (
            <li key={s.title} className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? 'md:ml-auto md:pl-14' : 'md:pr-14 md:text-right'}`}>
              <span aria-hidden className={`absolute left-3 top-2 size-3 -translate-x-1/2 rotate-45 border border-gold-light bg-wine-deep ${i % 2 ? 'md:left-0' : 'md:left-full'}`} />
              <Reveal>
                <p className="text-xs uppercase tracking-[.3em] text-gold-light">{s.when}</p>
                <h3 className="mt-1 font-script text-5xl">{s.title}</h3>
                <p className="mt-3 font-serif text-xl leading-relaxed text-beige/85">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
