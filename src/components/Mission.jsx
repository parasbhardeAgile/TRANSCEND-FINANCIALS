import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { brand } from '../data/content'

gsap.registerPlugin(ScrollTrigger)

export default function Mission() {
  const sectionRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(textRef.current, {
        backgroundPosition: '0% 0%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 60%',
          scrub: 1,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="mission" ref={sectionRef} className="relative bg-ink-950 py-32 md:py-44">
      <div className="container-x">
        <span className="eyebrow">Mission Statement</span>
        <p
          ref={textRef}
          className="mt-8 max-w-5xl font-display text-3xl md:text-5xl lg:text-6xl leading-[1.2] tracking-tight text-balance"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #fff 0%, #fff 50%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0.16) 100%)',
            backgroundSize: '220% 100%',
            backgroundPosition: '100% 0%',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          To provide quality financial services to corporate through innovation
          &amp; professionalism.
        </p>
        <div className="mt-16 divider-line" />
        <div className="mt-10 flex flex-wrap gap-x-16 gap-y-6 text-white/40 text-sm tracking-wide">
          <span>{brand.address}</span>
          <span className="hidden md:inline">•</span>
          <span>{brand.email}</span>
        </div>
      </div>
    </section>
  )
}
