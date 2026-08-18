import { motion } from 'framer-motion'
import {
  Building2,
  Wallet,
  TrendingDown,
  FileCheck2,
  ShipWheel,
  PackageSearch,
  ShieldCheck,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { financialServices, complianceServices } from '../data/content'

const icons = [Building2, Wallet, TrendingDown, FileCheck2, ShipWheel, PackageSearch]

export default function Services() {
  return (
    <section id="services" className="relative bg-ink-950 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Services Offered"
          title="Financial strategy, structured for growth."
          description="From project finance to trade credit, we architect capital solutions tailored to how your business actually operates."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {financialServices.map((service, i) => {
            const Icon = icons[i % icons.length]
            return (
              <Reveal key={service.title} delay={(i % 3) * 0.1}>
                <motion.div
                  whileHover={{ y: -6, borderColor: 'rgba(201,162,75,0.4)' }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="glass-panel group h-full p-8"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-400/25 bg-gold-400/[0.06] text-gold-300 transition-colors group-hover:bg-gold-400/15">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-white">{service.title}</h3>
                  <p className="mt-3 body-muted">{service.description}</p>
                </motion.div>
              </Reveal>
            )
          })}
        </div>

        <div className="mt-24">
          <Reveal>
            <div className="flex items-center gap-3">
              <ShieldCheck size={20} className="text-gold-400" strokeWidth={1.5} />
              <h3 className="font-display text-2xl text-white md:text-3xl">
                Compliance &amp; Liaison Services
              </h3>
            </div>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-4">
            {complianceServices.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm tracking-wide text-white/75 transition-colors hover:border-gold-400/40 hover:text-gold-300">
                  {item.title}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
