import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Opening } from './components/Opening'
import { Controls } from './components/Controls'
import { Hero, Couple, Story } from './components/Story'
// import { Gallery } from './components/Gallery'
import { EventSection } from './components/Events'
import { Farewell } from './components/Farewell'
import music from './assets/music.mp3'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const [opened, setOpened] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    const a = audio.current!
    a.play().then(() => {
      gsap.killTweensOf(a)
      gsap.to(a, { volume: Number(a.dataset.volume ?? 0.5), duration: 2.5 })
    }).catch(() => setPlaying(false)) // autoplay refused: the music button stays available
  }
  const toggle = () => {
    const a = audio.current!
    if (a.paused) return play()
    gsap.killTweensOf(a)
    gsap.to(a, { volume: 0, duration: 0.6, onComplete: () => a.pause() })
  }

  useEffect(() => {
    document.documentElement.style.overflow = opened ? '' : 'hidden'
    if (!opened) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach(el => {
        gsap.fromTo(el, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el.closest('section'), scrub: true } })
      })
    })
    return () => mm.revert()
  }, [opened])

  return (
    <MotionConfig reducedMotion="user">
      <audio ref={audio} src={music} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <AnimatePresence>
        {!opened && <Opening onStart={() => { audio.current!.volume = 0; play() }} onDone={() => { window.scrollTo(0, 0); setOpened(true) }} />}
      </AnimatePresence>
      {opened && (
        <>
          <main>
            <Hero />
            <Couple />
            <Story />
            <EventSection kind="wedding" />
            <EventSection kind="reception" />
            <Farewell />
          </main>
          <Controls audio={audio} playing={playing} toggle={toggle} />
        </>
      )}
    </MotionConfig>
  )
}
