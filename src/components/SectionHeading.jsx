import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}) {
  const isCenter = align === 'center'
  return (
    <div className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <Reveal>
          <span className={`eyebrow ${isCenter ? 'justify-center after:block after:h-px after:w-8 after:bg-gradient-to-l after:from-transparent after:to-gold-400/80' : ''}`}>
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.08}>
        <h2 className={`heading-lg mt-5 text-balance ${light ? 'text-ink-950' : ''}`}>{title}</h2>
      </Reveal>
      {description && (
        <Reveal delay={0.16}>
          <p className={`mt-5 body-muted text-lg ${light ? 'text-ink-950/60' : ''}`}>{description}</p>
        </Reveal>
      )}
    </div>
  )
}
