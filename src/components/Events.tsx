import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarHeart, Clock, MapPin, Navigation } from 'lucide-react'
import { events } from '../config'
import { photo } from '../photos'
import { Atmosphere, Divider, Reveal } from './ui'
import floralTop from '../assets/floral-top.webp'
import floralBottom from '../assets/floral-bottom.webp'
import leaves from '../assets/leaves.webp'

function Countdown({ to, dark }: { to: string; dark: boolean }) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t) }, [])
  const s = Math.floor((Date.parse(to) - now) / 1000)
  if (s <= 0) return <p className="font-script text-4xl">The celebration is here</p>
  const units = [['Days', Math.floor(s / 86400)], ['Hours', Math.floor(s / 3600) % 24], ['Minutes', Math.floor(s / 60) % 60], ['Seconds', s % 60]] as const
  return (
    <div role="timer" className="grid grid-cols-4 gap-2 sm:gap-3">
      {units.map(([label, v]) => (
        <div key={label} className={`rounded-t-full border px-1 pb-3 pt-6 ${dark ? 'border-gold-light/35 bg-white/5' : 'border-gold/35 bg-white/60'}`}>
          <div className="relative h-10 overflow-hidden sm:h-12">
            <AnimatePresence initial={false}>
              <motion.span key={v} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '-100%', opacity: 0 }} transition={{ duration: 0.45 }}
                className="absolute inset-0 font-serif text-3xl font-medium tabular-nums lining-nums sm:text-4xl">{String(v).padStart(2, '0')}</motion.span>
            </AnimatePresence>
          </div>
          <p className="text-[9px] uppercase tracking-[.14em] opacity-75 sm:text-[10px]">{label}</p>
        </div>
      ))}
    </div>
  )
}

function VenueMap({ lat, lng, venue, href, dark }: { lat: number; lng: number; venue: string; href: string; dark: boolean }) {
  // Google Maps refuses to load inside preview frames, so those get a drawn map that links out.
  if (window.self === window.top)
    return <iframe title={`Map to ${venue}`} loading="lazy" className="h-56 w-full rounded-2xl border border-gold/40" src={`https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`} referrerPolicy="no-referrer-when-downgrade" />
  const line = dark ? 'rgb(226 197 131 / .14)' : 'rgb(166 124 46 / .16)'
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${venue} in Google Maps`} className="flex h-44 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-gold/40"
      style={{ backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`, backgroundSize: '28px 28px' }}>
      <motion.span animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2.2 }}><MapPin className="size-10" strokeWidth={1.3} /></motion.span>
      <span className="text-[11px] uppercase tracking-[.25em]">View on Google Maps</span>
    </a>
  )
}

export function EventSection({ kind }: { kind: 'wedding' | 'reception' }) {
  const e = events[kind]
  const dark = kind === 'reception'
  const venuePhoto = photo(`${kind}-venue`)
  const accent = dark ? 'text-gold-light' : 'text-gold'
  return (
    <section id={kind} className={`relative overflow-hidden px-4 py-24 md:py-32 ${dark ? 'bg-night text-beige' : 'text-wine'}`}
      style={dark ? undefined : { background: 'linear-gradient(180deg, #f8e9e6, #fbf7f0 40%, #f3e2de)' }}>
      {dark ? (
        <div aria-hidden data-parallax className="pointer-events-none absolute -inset-y-[10%] inset-x-0 opacity-20" style={{ backgroundImage: `url(${leaves})`, backgroundSize: '280px' }} />
      ) : (
        <div aria-hidden data-parallax className="pointer-events-none absolute inset-0">
          <img src={floralTop} alt="" className="absolute right-0 top-[6%] w-32 mix-blend-multiply md:w-72" />
          <img src={floralBottom} alt="" className="absolute bottom-[6%] left-0 w-32 mix-blend-multiply md:w-72" />
        </div>
      )}
      <Atmosphere petals={dark ? 0 : 10} sparks={dark ? 26 : 8} />
      <Reveal className={`relative mx-auto max-w-2xl px-5 py-12 text-center sm:px-12 sm:py-16 ${dark
        ? 'rounded-3xl border border-gold-light/40 bg-night/85 shadow-[0_30px_80px_rgb(0_0_0/.55)] backdrop-blur'
        : 'paper rounded-t-[999px] rounded-b-3xl border border-gold/45 !pt-24 shadow-[0_30px_80px_rgb(94_22_36/.16)] sm:!pt-36'}`}>
        <p className={`text-xs uppercase tracking-[.38em] ${accent}`}>{e.eyebrow}</p>
        <h2 className="mt-3 font-serif text-4xl italic leading-tight md:text-5xl">{e.heading}</h2>
        <div className="mt-6 space-y-3 font-serif text-xl leading-relaxed">{e.message.map(m => <p key={m}>{m}</p>)}</div>
        <Divider className={`my-10 ${accent}`} />

        <motion.div initial={{ opacity: 0, scale: 0.7, letterSpacing: '.3em' }} whileInView={{ opacity: 1, scale: 1, letterSpacing: '0em' }} viewport={{ once: true }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
          <p className="font-serif text-2xl">{e.day}</p>
          <p className="foil font-serif text-[9rem] font-medium leading-[.95] lining-nums">{e.date}</p>
          <p className="font-serif text-3xl">{e.month} {e.year}</p>
          {e.extra && <p className="mt-1 font-serif text-lg italic opacity-80">({e.extra})</p>}
        </motion.div>

        {venuePhoto && <img src={venuePhoto} alt={e.venue} loading="lazy" className="mt-10 aspect-[16/10] w-full rounded-2xl object-cover" />}

        <dl className="mt-10 space-y-7">
          <div><dt className={`flex items-center justify-center gap-2 text-[11px] uppercase tracking-[.3em] ${accent}`}><Clock className="size-4" />Time</dt>
            <dd className="mt-2 font-serif text-2xl lining-nums">{e.time}</dd></div>
          <div><dt className={`flex items-center justify-center gap-2 text-[11px] uppercase tracking-[.3em] ${accent}`}><MapPin className="size-4" />Venue</dt>
            <dd className="mt-2"><span className="block font-serif text-3xl">{e.venue}</span><span className="mx-auto mt-2 block max-w-sm text-sm leading-relaxed opacity-85">{e.address}</span></dd></div>
        </dl>

        <div className="mt-9"><VenueMap lat={e.lat} lng={e.lng} venue={e.venue} href={e.directions} dark={dark} /></div>
        <a href={e.directions} target="_blank" rel="noopener noreferrer" className={`mt-6 inline-flex min-h-12 items-center gap-3 rounded-full px-8 text-xs font-normal uppercase tracking-[.25em] transition hover:-translate-y-0.5 ${dark ? 'bg-gold-light text-night' : 'bg-wine text-ivory'}`}>
          <Navigation className="size-4" /> Get directions
        </a>

        <div className="mt-12">
          <p className={`mb-4 flex items-center justify-center gap-2 text-[11px] uppercase tracking-[.3em] ${accent}`}><CalendarHeart className="size-4" />Counting down</p>
          <Countdown to={e.start} dark={dark} />
        </div>
        <p className="mt-10 font-serif text-lg italic opacity-80">{e.blessing}</p>
      </Reveal>
    </section>
  )
}
