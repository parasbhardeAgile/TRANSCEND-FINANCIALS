import { brand } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-4 text-sm text-white/40 md:flex-row">
        <span className="font-display text-base text-white/70">
          TRANSCEND <span className="gold-text">FINANCIALS</span>
        </span>
        <p>© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
        <p className="text-white/30">{brand.tagline}</p>
      </div>
    </footer>
  )
}
