import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useReveal } from '@/hooks/useReveal'
import CountUp from './CountUp'

gsap.registerPlugin(ScrollTrigger)

const STAGES = [
  { label: 'Commit', desc: 'You push to your git branch.' },
  { label: 'Build', desc: 'Amplify installs deps and builds the frontend.' },
  { label: 'Provision', desc: 'Backend resources are deployed for you.' },
  { label: 'Live', desc: 'Served worldwide on a CDN over HTTPS.' },
]

const STATS = [
  { to: 1, label: 'git push to deploy' },
  { to: 4, label: 'automated stages' },
  { to: 0, label: 'servers to manage' },
]

export default function Pipeline() {
  const reveal = useReveal<HTMLElement>()
  const reduced = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const fill = fillRef.current
    if (!track || !fill) return

    // Reduced motion or mobile (stacked): show everything fully lit, no scrub.
    const isMobile = window.matchMedia('(max-width: 860px)').matches
    if (reduced || isMobile) {
      gsap.set(fill, { scaleX: 1 })
      track.querySelectorAll('.stage').forEach((n) => n.classList.add('is-lit'))
      return
    }

    const nodes = gsap.utils.toArray<HTMLElement>('.stage', track)
    gsap.set(fill, { scaleX: 0, transformOrigin: 'left center' })

    // A single scrubbed trigger drives both the line fill and the node lighting.
    const st = ScrollTrigger.create({
      trigger: track,
      start: 'top 70%',
      end: 'bottom 60%',
      scrub: 0.6,
      onUpdate: (self) => {
        const p = self.progress
        gsap.set(fill, { scaleX: p })
        nodes.forEach((node, i) => {
          node.classList.toggle('is-lit', p >= i / nodes.length)
        })
      },
    })

    return () => st.kill()
  }, [reduced])

  return (
    <section
      id="idea"
      ref={reveal}
      className="px-[clamp(20px,5vw,56px)] py-[clamp(72px,12vh,140px)]"
    >
      <div className="mx-auto max-w-[1120px]">
        <p
          data-reveal
          className="mb-[18px] font-mono text-sm uppercase tracking-[0.1em] text-coral"
        >
          01 — The idea
        </p>
        <h2
          data-reveal
          className="max-w-[18ch] text-[clamp(1.9rem,4.5vw,3rem)] font-semibold"
        >
          One workflow, from commit to live URL.
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-[60ch] text-[1.06rem] text-muted-foreground"
        >
          Instead of wiring up build servers, hosting, and cloud resources by
          hand, you connect a repo once. Amplify turns every push into a
          deployment — building your app, provisioning what the backend needs,
          and putting it online.
        </p>

        {/* Signature pipeline */}
        <div ref={trackRef} data-reveal className="relative mt-16">
          {/* Track line */}
          <div className="absolute left-0 right-0 top-[27px] h-[3px] overflow-hidden rounded bg-line max-[860px]:bottom-0 max-[860px]:left-[27px] max-[860px]:right-auto max-[860px]:top-0 max-[860px]:h-auto max-[860px]:w-[3px]">
            <div
              ref={fillRef}
              className="grad-bg absolute inset-0 origin-left max-[860px]:!scale-y-100"
            />
          </div>

          <ol className="relative grid grid-cols-4 gap-6 max-[860px]:grid-cols-1 max-[860px]:gap-9">
            {STAGES.map((stage, i) => (
              <li key={stage.label} className="stage flex flex-col items-start">
                <span className="stage__node grid size-14 place-items-center rounded-full border-2 border-line bg-panel transition-all duration-300">
                  <span className="stage__index font-mono text-lg text-muted-foreground transition-colors duration-300">
                    {i + 1}
                  </span>
                </span>
                <span className="mt-[18px] font-display text-[1.15rem] font-semibold">
                  {stage.label}
                </span>
                <span className="mt-1.5 max-w-[22ch] text-[0.95rem] text-muted-foreground">
                  {stage.desc}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Honest stat strip */}
        <dl
          data-reveal
          className="mt-16 grid grid-cols-3 gap-4 border-t border-line pt-8 max-[600px]:grid-cols-1 max-[600px]:gap-6"
        >
          {STATS.map((stat) => (
            <div key={stat.label}>
              <dt className="grad-text font-display text-[clamp(2.2rem,5vw,3rem)] font-bold leading-none">
                <CountUp to={stat.to} />
              </dt>
              <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
