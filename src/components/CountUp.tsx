import { useEffect, useRef, useState } from 'react'
import { useInView } from 'motion/react'
import { AnimatedNumber } from '@/components/ui/animated-number'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Counts from 0 up to `to` the first time it scrolls into view. Renders the
 * final value immediately under reduced motion.
 */
export default function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (inView) setValue(to)
  }, [inView, to])

  return (
    <span ref={ref}>
      <AnimatedNumber value={reduced ? to : value} />
    </span>
  )
}
