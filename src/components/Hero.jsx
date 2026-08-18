import { useEffect, useRef, Suspense, lazy } from 'react'
import gsap from 'gsap'
import { ArrowDown } from 'lucide-react'

const HeroScene = lazy(() => import('../three/HeroScene'))

export default function Hero() {
  const rootRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.set('[data-hero-line]', { yPercent: 120 })
        .set('[data-hero-fade]', { opacity: 0, y: 16 })
        .to('[data-hero-glow]', { opacity: 1, duration: 1.6, ease: 'power2.out' }, 0)
        .to('[data-hero-eyebrow]', { opacity: 1, y: 0, duration: 0.8 }, 0.2)
        .to('[data-hero-line]', { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.35)
        .to('[data-hero-fade]', { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.9)
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden bg-ink-950"
    >
      <div
        data-hero-glow
        className="pointer-events-none absolute inset-0 bg-radial-fade opacity-0"
      />
      <div className="absolute inset-0 bg-noise" />

      <div className="absolute inset-0 opacity-80">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950" />

      <div className="container-x relative z-10 pt-24">
        <span
          data-hero-eyebrow
          className="eyebrow opacity-0 translate-y-4"
        >
          Corporate Financial Advisory
        </span>

        <h1 className="heading-xl mt-6 max-w-5xl">
          <span className="block overflow-hidden">
            <span data-hero-line className="block">Your Long Term</span>
          </span>
          <span className="block overflow-hidden">
            <span data-hero-line className="gold-text block">Growth Partner</span>
          </span>
        </h1>

        <p data-hero-fade className="mt-8 max-w-xl text-lg body-muted">
          Quality financial services for corporates — built on innovation, professionalism,
          and long-standing relationships with India&rsquo;s leading banks and institutions.
        </p>

        <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-5">
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary"
          >
            Start a Conversation
          </button>
          <button
            onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-ghost"
          >
            Explore Services
          </button>
        </div>
      </div>

      <div
        data-hero-fade
        className="absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-white/40"
      >
        <span className="text-[11px] uppercase tracking-widest2">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </div>
    </section>
  )
}
