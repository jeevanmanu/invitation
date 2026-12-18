import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { couple, invitation } from '../config'
import { Atmosphere, Divider, Monogram } from './ui'
import garden from '../assets/opening.mp4'
import ganesha from '../assets/ganesha.webp'

export function Opening({ onStart, onDone }: { onStart: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline>()
  const [loading, setLoading] = useState(true)
  const [opening, setOpening] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1300)
    return () => { clearTimeout(t); tl.current?.kill() }
  }, [])

  const open = () => {
    if (opening) return
    setOpening(true)
    onStart()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return onDone()
    const q = gsap.utils.selector(root)
    tl.current = gsap.timeline({ onComplete: onDone }).timeScale(2.2) // overall opening speed: higher is faster
      .to(q('.prompt'), { autoAlpha: 0, y: 16, duration: 0.5 })
      .to(q('.seal'), { scale: 0, rotate: 90, autoAlpha: 0, duration: 0.6, ease: 'back.in(2)' }, 0)
      .to(q('.flap'), { rotateX: 180, duration: 1.2, ease: 'power3.inOut' }, 0.45)
      .set(q('.flap'), { zIndex: 1 }, 1.05)
      .to(q('.card'), { y: '-72%', duration: 1.3, ease: 'power3.inOut' }, 1.5)
      .set(q('.card'), { zIndex: 40 })
      .to(q('.env-part'), { autoAlpha: 0, y: 90, duration: 0.9, ease: 'power2.in' }, '<')
      .to(q('.card'), { y: '4%', scale: 1.28, duration: 1.2, ease: 'power3.inOut' }, '<')
      .to(q('.cover'), { rotateX: 178, duration: 1.6, ease: 'power2.inOut' }, '-=0.15')
      .to(q('.cover'), { autoAlpha: 0, duration: 0.45 }, '-=0.65')
      .fromTo(q('.glow'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.3, duration: 1.8 }, '-=1.3')
      .to({}, { duration: 0.6 })
  }

  return (
    <motion.div ref={root} exit={{ opacity: 0, scale: 1.08 }} transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4"
      style={{ background: 'radial-gradient(ellipse at 50% 35%, #7b2435 0%, #4a101d 48%, #23060c 100%)' }}>
      <video src={garden} autoPlay={!matchMedia('(prefers-reduced-motion: reduce)').matches} muted loop playsInline aria-hidden className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, rgb(35 6 12 / .35) 0%, rgb(35 6 12 / .68) 100%)' }} />
      <div className="glow pointer-events-none absolute size-[70vmax] rounded-full opacity-0" style={{ background: 'radial-gradient(circle, rgb(243 220 151 / .3), transparent 65%)' }} />
      <Atmosphere petals={opening ? 26 : 8} sparks={22} />

      <AnimatePresence>
        {loading && (
          <motion.div key="loader" exit={{ opacity: 0 }} transition={{ duration: 0.7 }} className="absolute inset-0 z-50 flex flex-col items-center justify-center gap-6 bg-wine-deep" role="status">
            <motion.div initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.4 }}>
              <Monogram className="foil text-8xl" />
            </motion.div>
            <div className="h-px w-40 overflow-hidden bg-gold-light/15">
              <motion.div className="h-full bg-gold-light" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} style={{ originX: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative mt-10 aspect-[7/5] w-[min(86vw,440px,100vh)] [perspective:1400px] landscape:max-md:mt-0 landscape:max-md:w-[min(48vw,330px)]">
        <div className="env-part absolute inset-0 rounded-md bg-[#c9a98f] shadow-[0_30px_70px_rgb(0_0_0/.6)]" />
        <div className="card paper absolute inset-x-[5%] bottom-[4%] top-[5%] z-10 rounded shadow-xl [perspective:1200px] [transform-style:preserve-3d]">
          <div className="absolute inset-0 flex flex-col items-center justify-center border border-gold/40 p-3 text-center">
            <img src={ganesha} alt="" className="h-9 sm:h-12" />
            <p className="mt-1 font-script text-3xl leading-tight text-wine sm:text-4xl">{couple.groom.short} &amp; {couple.bride.short}</p>
            <Divider className="my-2 text-gold" />
            <p className="font-serif text-sm italic sm:text-base">request the joy of your company</p>
            <p className="mt-1 text-[10px] uppercase tracking-[.25em] text-gold">{invitation.dates}</p>
          </div>
          <div className="cover absolute inset-0 flex origin-top items-center justify-center rounded border border-gold-light/70 bg-wine [backface-visibility:hidden]">
            <Monogram className="foil text-6xl" />
          </div>
        </div>
        <div className="env-part pointer-events-none absolute inset-0 z-20 rounded-md" style={{ background: 'linear-gradient(160deg, #f1e3d0, #e2cbb1)', clipPath: 'polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)' }} />
        <div className="env-part pointer-events-none absolute inset-0 z-20" style={{ background: 'linear-gradient(0deg, #ead7bf, #d9bea0)', clipPath: 'polygon(0 100%, 50% 46%, 100% 100%)' }} />
        <div className="env-part flap pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%] origin-top" style={{ background: 'linear-gradient(180deg, #f6ebdc, #ddc3a5)', clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }} />
        <button onClick={open} aria-label="Open your invitation" className="seal absolute left-1/2 top-[58%] z-40 -ml-10 -mt-10 flex size-20 cursor-pointer items-center justify-center rounded-full border-2 border-gold-light/60 text-gold-light shadow-[0_6px_18px_rgb(0_0_0/.45),inset_0_0_14px_rgb(0_0_0/.5)] transition-shadow hover:shadow-[0_0_34px_rgb(226_197_131/.7)]" style={{ background: 'radial-gradient(circle at 35% 30%, #9b2f43, #4d0f1c)' }}>
          <Monogram className="text-3xl" />
        </button>
      </div>

      <div className="prompt relative z-10 mt-9 text-center landscape:max-md:mt-4">
        <p className="font-serif text-2xl italic text-beige landscape:max-md:hidden">A Special Invitation Awaits You</p>
        <button onClick={open} className="mt-5 min-h-12 cursor-pointer rounded-full border border-gold-light/70 bg-white/5 px-8 text-xs font-normal tracking-[.28em] text-gold-light backdrop-blur transition hover:bg-gold-light hover:text-wine-deep landscape:max-md:mt-0">
          OPEN YOUR INVITATION
        </button>
      </div>
    </motion.div>
  )
}
