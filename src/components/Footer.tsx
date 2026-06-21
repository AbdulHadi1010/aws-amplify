import { BrandDot } from './Nav'

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-[1120px] flex-wrap items-center justify-between gap-4 px-[clamp(20px,5vw,56px)] max-[600px]:flex-col max-[600px]:items-start">
        <a
          href="#top"
          aria-label="Amplify, back to top"
          className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
        >
          <BrandDot />
          <span>Amplify</span>
        </a>
        <p className="font-mono text-[0.82rem] text-muted-foreground">
          Built as a test explainer · Not affiliated with AWS
        </p>
      </div>
    </footer>
  )
}
