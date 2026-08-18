import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { team } from '../data/content'

function initials(name) {
  return name
    .replace(/^CA\s+/, '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
}

export default function Team() {
  return (
    <section id="team" className="relative bg-ink-950 py-28 md:py-36">
      <div className="container-x">
        <SectionHeading
          eyebrow="Management Team"
          title="Led by people who have sat on both sides of the table."
          align="center"
        />

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="glass-panel h-full p-8 md:p-10"
              >
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold-400/30 bg-gradient-to-br from-gold-400/20 to-transparent font-display text-xl text-gold-200">
                    {initials(member.name)}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl text-white md:text-3xl">{member.name}</h3>
                    <p className="mt-1 text-xs uppercase tracking-widest2 text-gold-400/90">
                      {member.role}
                    </p>
                  </div>
                </div>
                <p className="mt-7 body-muted">{member.bio}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
