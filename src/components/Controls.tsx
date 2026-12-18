import { useEffect, useState, type RefObject } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ArrowUp, Menu, Pause, Play, Volume2, X } from 'lucide-react'

const links = [['invitation', 'Invitation'], ['couple', 'Bride & Groom'], ['story', 'Our Story'], ['wedding', 'Wedding'], ['reception', 'Reception'], ['share', 'Share']]
const glass = 'border border-gold/40 bg-ivory/85 text-wine shadow-lg backdrop-blur-md'

export function Controls({ audio, playing, toggle }: { audio: RefObject<HTMLAudioElement>; playing: boolean; toggle: () => void }) {
  const [menu, setMenu] = useState(false)
  const [top, setTop] = useState(false)
  const [vol, setVol] = useState(50)
  const [showVol, setShowVol] = useState(false)

  useEffect(() => {
    const on = () => setTop(scrollY > innerHeight)
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])

  const volume = (v: number) => {
    setVol(v)
    const a = audio.current
    if (!a) return
    gsap.killTweensOf(a)
    a.volume = v / 100
    a.dataset.volume = String(v / 100)
  }
  const jump = (id: string) => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }

  return (
    <>
      <nav className="fixed left-3 top-[calc(.75rem+env(safe-area-inset-top,0px))] z-40">
        <button onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className={`flex size-12 cursor-pointer items-center justify-center rounded-full ${glass}`}>{menu ? <X /> : <Menu />}</button>
        <AnimatePresence>
          {menu && (
            <motion.ul initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className={`mt-2 max-h-[75svh] w-52 overflow-y-auto rounded-2xl p-2 ${glass}`}>
              {links.map(([id, label]) => (
                <li key={id}><button onClick={() => jump(id)} className="min-h-11 w-full cursor-pointer rounded-xl px-4 text-left font-serif text-lg hover:bg-beige">{label}</button></li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
      <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-3 z-40 flex flex-col items-end gap-3">
        <AnimatePresence>
          {top && (
            <motion.button initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} onClick={() => jump('invitation')} aria-label="Back to top" className={`flex size-12 cursor-pointer items-center justify-center rounded-full ${glass}`}><ArrowUp /></motion.button>
          )}
        </AnimatePresence>
        <div className={`flex items-center rounded-full ${glass}`}>
          {showVol && <input id="volume" type="range" min={0} max={100} value={vol} onChange={e => volume(Number(e.target.value))} aria-label="Music volume" className="ml-4 w-24 accent-[#5e1624]" />}
          <button onClick={() => setShowVol(!showVol)} aria-label="Volume" aria-expanded={showVol} className="flex size-12 cursor-pointer items-center justify-center"><Volume2 className="size-5" /></button>
          <button onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'} className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-wine text-ivory">{playing ? <Pause className="size-5" /> : <Play className="size-5" />}</button>
        </div>
      </div>
    </>
  )
}
