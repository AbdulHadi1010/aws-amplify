import { ArrowUp } from 'lucide-react'
import { BgAnimateButton } from '@/components/ui/bg-animate-button'
import { useReveal } from '@/hooks/useReveal'

export default function FinalCTA() {
  const reveal = useReveal<HTMLElement>()

  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section
      ref={reveal}
      className="px-[clamp(20px,5vw,56px)] py-[clamp(72px,12vh,140px)] text-center"
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-center">
        <h2
          data-reveal
          className="max-w-[20ch] text-[clamp(2.2rem,6vw,4rem)] font-semibold"
        >
          From repo to live URL,{' '}
          <span className="grad-text">without the plumbing.</span>
        </h2>
        <p
          data-reveal
          className="mt-6 max-w-[54ch] text-[1.1rem] text-muted-foreground"
        >
          Connect a repository, let Amplify build and provision, and share a real
          URL. The infrastructure is handled — you stay in your codebase.
        </p>
        <div data-reveal className="mt-9">
          <BgAnimateButton
            gradient="brand"
            animation="spin"
            rounded="full"
            size="lg"
            onClick={toTop}
            className="inline-flex items-center gap-2"
          >
            <span className="inline-flex items-center gap-2">
              <ArrowUp className="size-4" />
              Back to top
            </span>
          </BgAnimateButton>
        </div>
      </div>
    </section>
  )
}
