import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#idea', label: 'What it is' },
  { href: '#features', label: 'Features' },
  { href: '#generations', label: 'Gen 1 vs 2' },
  { href: '#deploy', label: 'Deploy' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      aria-label="Primary"
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b border-transparent backdrop-blur-md transition-colors duration-300',
        scrolled ? 'border-line bg-ink/80' : 'bg-ink/40',
      )}
    >
      <div className="mx-auto flex max-w-[1120px] items-center justify-between px-[clamp(20px,5vw,56px)] py-3.5">
        <a
          href="#top"
          aria-label="Amplify, back to top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-ink rounded-md"
        >
          <BrandDot />
          <span>Amplify</span>
        </a>
        <ul className="flex gap-7 text-sm max-[600px]:hidden">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded px-0.5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function BrandDot() {
  return (
    <span
      aria-hidden="true"
      className="grad-bg size-2.5 rounded-full shadow-[0_0_14px_2px_rgba(255,107,74,0.7)]"
    />
  )
}
