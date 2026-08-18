import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ onDone }) {
  const rootRef = useRef(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true)
        onDone?.()
      },
    })
    tl.to('[data-preloader-bar]', { scaleX: 1, duration: 1.1, ease: 'power2.inOut' })
      .to('[data-preloader-label]', { opacity: 0, duration: 0.3 }, '-=0.2')
      .to(rootRef.current, { opacity: 0, duration: 0.6, ease: 'power2.inOut' })
    return () => tl.kill()
  }, [onDone])

  if (hidden) return null

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-ink-950"
    >
      <span data-preloader-label className="font-display text-2xl tracking-widest text-white">
        TRANSCEND <span className="gold-text">FINANCIALS</span>
      </span>
      <div className="h-px w-56 overflow-hidden bg-white/10">
        <div
          data-preloader-bar
          className="h-full w-full origin-left scale-x-0 bg-gold-400"
        />
      </div>
    </div>
  )
}
