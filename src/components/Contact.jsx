import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { brand } from '../data/content'

const details = [
  { icon: MapPin, label: 'Office', value: brand.address },
  { icon: Phone, label: 'Phone', value: brand.phone, href: `tel:+${brand.phoneRaw}` },
  { icon: Mail, label: 'Email', value: brand.email, href: `mailto:${brand.email}` },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Enquiry from ${form.name || 'Website'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${brand.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-ink-950 py-28 md:py-36">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[900px] -translate-x-1/2 bg-radial-fade opacity-70" />
      <div className="container-x relative grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Get in Touch"
            title="Let's plan your next stage of growth."
            description="Tell us about your financing requirement and our team will get back to you promptly."
          />

          <div className="mt-12 flex flex-col gap-6">
            {details.map((item, i) => (
              <Reveal key={item.label} delay={i * 0.08}>
                <a
                  href={item.href}
                  className="group flex items-start gap-4 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 transition-colors hover:border-gold-400/30"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-400/25 text-gold-300">
                    <item.icon size={18} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest2 text-white/40">
                      {item.label}
                    </div>
                    <div className="mt-1 text-white/85 group-hover:text-gold-300 transition-colors">
                      {item.value}
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="glass-panel p-8 md:p-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="text-xs uppercase tracking-widest2 text-white/40">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-white placeholder-white/25 outline-none transition-colors focus:border-gold-400/50"
                  placeholder="Your full name"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="text-xs uppercase tracking-widest2 text-white/40">Email</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-white placeholder-white/25 outline-none transition-colors focus:border-gold-400/50"
                  placeholder="you@company.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="text-xs uppercase tracking-widest2 text-white/40">
                  How can we help?
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-white placeholder-white/25 outline-none transition-colors focus:border-gold-400/50"
                  placeholder="Tell us about your financing requirement..."
                />
              </div>
            </div>
            <button type="submit" className="btn-primary mt-8 w-full sm:w-auto">
              Send Enquiry <Send size={15} />
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
