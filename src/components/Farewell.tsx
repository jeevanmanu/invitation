import { useState } from 'react'
import { Check, Copy, MessageCircle, Phone } from 'lucide-react'
import { contacts, couple, shareText } from '../config'
import { Atmosphere, Divider, Monogram, Reveal } from './ui'

export function Farewell() {
  const [copied, setCopied] = useState(false)
  // Only add the page link when this is the real hosted site, not a preview frame or a local file.
  const link = window.self === window.top && location.protocol.startsWith('http') ? `\n\n${location.href}` : ''
  const text = shareText + link
  const copy = () => navigator.clipboard?.writeText(text).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }).catch(() => {})
  const btn = 'inline-flex min-h-12 cursor-pointer items-center gap-3 rounded-full px-7 text-xs font-normal uppercase tracking-[.22em] transition hover:-translate-y-0.5'
  return (
    <section id="share" className="relative overflow-hidden px-6 pb-32 pt-24 text-center text-beige md:pt-32" style={{ background: 'radial-gradient(ellipse at 50% 20%, #7b2435, #360b14 70%)' }}>
      <Atmosphere petals={14} sparks={20} />
      <Reveal className="relative mx-auto max-w-2xl">
        <Monogram className="foil text-8xl" />
        <h2 className="mt-8 font-serif text-4xl italic md:text-6xl">We will be waiting for you</h2>
        <p className="mt-6 font-serif text-xl leading-relaxed">Come with your family, come with your blessings. It would mean the world to us to look up and see you there.</p>
        <p className="mt-8 text-xs uppercase tracking-[.35em] text-gold-light">With all our love</p>
        <p className="mt-2 font-script text-5xl">{couple.groom.short} &amp; {couple.bride.short}</p>
        <Divider className="my-12 text-gold-light" />
        <div className="flex flex-wrap justify-center gap-3">
          <a className={`${btn} bg-gold-light text-wine-deep`} href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" />Share on WhatsApp</a>
          <button className={`${btn} border border-gold-light/60`} onClick={copy}>{copied ? <Check className="size-4" /> : <Copy className="size-4" />}{copied ? 'Copied' : 'Copy invitation'}</button>
        </div>
        <div className="mt-12">
          <p className="text-[11px] uppercase tracking-[.3em] text-gold-light">For any help, call us</p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-8 gap-y-2">
            {contacts.map(n => <a key={n} href={`tel:+91${n.replace(/\s/g, '')}`} className="inline-flex min-h-11 select-text items-center gap-2 font-serif text-xl lining-nums"><Phone className="size-4" />+91 {n}</a>)}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
