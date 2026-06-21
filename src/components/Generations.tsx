import { Check } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { cn } from '@/lib/utils'

const GEN1 = [
  'Backend defined through the Amplify CLI and config files.',
  'Resources set up via interactive prompts (amplify add …).',
  'Shared backend environments, edited through generated config.',
  'Still supported, but no longer the recommended starting point.',
]

const GEN2 = [
  'Backend defined in code — TypeScript, in your repo.',
  'Type-safe data, auth, and storage inferred from your definitions.',
  'A personal cloud sandbox per developer that mirrors production.',
  'The current default for new Amplify projects.',
]

function GenColumn({
  tag,
  title,
  sub,
  items,
  featured,
}: {
  tag: string
  title: string
  sub: string
  items: string[]
  featured?: boolean
}) {
  return (
    <article
      data-reveal
      className={cn(
        'rounded-2xl border p-8',
        featured
          ? 'border-coral/55 bg-[linear-gradient(180deg,rgba(255,107,74,0.08),rgba(21,22,31,0.6))]'
          : 'border-line bg-panel',
      )}
    >
      <span
        className={cn(
          'inline-block rounded-full border px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em]',
          featured
            ? 'border-coral/50 text-coral'
            : 'border-line text-muted-foreground',
        )}
      >
        {tag}
      </span>
      <h3 className="mt-[18px] text-2xl font-semibold">{title}</h3>
      <p className="mt-1.5 text-[0.95rem] text-muted-foreground">{sub}</p>
      <ul className="mt-6 flex flex-col gap-3.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[0.99rem]">
            <span
              className={cn(
                'mt-0.5 inline-flex size-5 flex-none items-center justify-center rounded-full',
                featured ? 'grad-bg text-white' : 'bg-line text-foreground',
              )}
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            {item}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Generations() {
  const reveal = useReveal<HTMLElement>()

  return (
    <section
      id="generations"
      ref={reveal}
      className="px-[clamp(20px,5vw,56px)] py-[clamp(72px,12vh,140px)]"
    >
      <div className="mx-auto max-w-[1120px]">
        <p
          data-reveal
          className="mb-[18px] font-mono text-sm uppercase tracking-[0.1em] text-coral"
        >
          03 — Gen 1 vs Gen 2
        </p>
        <h2
          data-reveal
          className="max-w-[18ch] text-[clamp(1.9rem,4.5vw,3rem)] font-semibold"
        >
          Two ways to define a backend.
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-[60ch] text-[1.06rem] text-muted-foreground"
        >
          Amplify has two generations. Gen 1 is the original CLI-driven approach.
          Gen 2 is the code-first model and the one you’ll start with today.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
          <GenColumn
            tag="Gen 1"
            title="CLI & config-driven"
            sub="The original, legacy approach."
            items={GEN1}
          />
          <GenColumn
            tag="Gen 2 · current default"
            title="Code-first TypeScript"
            sub="Recommended for new projects."
            items={GEN2}
            featured
          />
        </div>
      </div>
    </section>
  )
}
