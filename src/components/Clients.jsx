import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { clients, associations } from '../data/content'

export default function Clients() {
  const loop = [...clients, ...clients]

  return (
    <section id="clients" className="relative overflow-hidden bg-ink-900 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Our Esteemed Clients"
          title="Trusted by builders across industries."
          description="Our relationship spans a varied class of investors and industrial groups."
        />
      </div>

      <div className="relative mt-16">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-900 to-transparent md:w-40" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-900 to-transparent md:w-40" />

        <div className="flex w-max animate-marquee gap-4">
          {loop.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex items-center whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.02] px-8 py-4 text-lg font-display text-white/70"
            >
              {client}
            </div>
          ))}
        </div>
      </div>

      <div className="container-x mt-24">
        <Reveal>
          <span className="eyebrow">Our Associations</span>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-6">
          {associations.map((a, i) => (
            <Reveal key={a} delay={i * 0.08}>
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-8 py-6 font-display text-xl text-white/85 md:text-2xl">
                {a}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
