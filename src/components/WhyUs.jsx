import { Check } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import Counter from './Counter'
import { whyUs, stats } from '../data/content'

export default function WhyUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-ink-900 py-28 md:py-36">
      <div className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-gold-500/[0.06] blur-[120px]" />
      <div className="container-x relative grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Why Transcend Financials"
            title="Judgement earned across market cycles."
          />

          <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/[0.08] pt-10 sm:grid-cols-4 lg:grid-cols-2">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08}>
                <div>
                  <div className="font-display text-4xl text-gold-300 md:text-5xl">
                    <Counter value={stat.value} />
                  </div>
                  <div className="mt-2 text-sm text-white/50">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {whyUs.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="group flex gap-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors hover:border-gold-400/30 hover:bg-white/[0.04]">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold-400/30 text-gold-400">
                  <Check size={15} strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="font-display text-xl text-white md:text-2xl">{item.title}</h3>
                  <p className="mt-2 body-muted">{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
