import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import gsap from 'gsap'

export default function Counter({ value, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const [display, setDisplay] = useState('0')

  const numeric = parseFloat(String(value).replace(/[^0-9.]/g, '')) || 0
  const prefix = String(value).match(/^[^0-9]*/)?.[0] || ''
  const suffix = String(value).match(/[^0-9.]*$/)?.[0] || ''

  useEffect(() => {
    if (!inView) return
    const obj = { val: 0 }
    gsap.to(obj, {
      val: numeric,
      duration: 1.8,
      ease: 'power2.out',
      onUpdate: () => {
        const isInt = Number.isInteger(numeric)
        setDisplay(isInt ? Math.round(obj.val).toString() : obj.val.toFixed(1))
      },
    })
  }, [inView, numeric])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  )
}
