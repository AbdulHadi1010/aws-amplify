// Ambient backdrop: deep ink base, a static rich gradient wash, and a few
// blurred brand blobs that drift via GPU transforms (cheap — no per-frame
// repaints). Motion is disabled under prefers-reduced-motion via CSS.
export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* Static colour wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 15% 5%, rgba(255,107,74,0.28) 0%, transparent 60%), radial-gradient(55% 50% at 90% 30%, rgba(124,92,255,0.30) 0%, transparent 60%), radial-gradient(60% 55% at 50% 100%, rgba(124,92,255,0.20) 0%, transparent 55%)',
        }}
      />

      {/* Drifting blobs */}
      <div className="blob-drift absolute -left-[12vw] -top-[14vw] size-[46vw] max-w-[680px] rounded-full bg-[radial-gradient(circle,var(--coral),transparent_62%)] opacity-50 blur-[110px]" />
      <div className="blob-drift-2 absolute right-[-14vw] top-[34vh] size-[46vw] max-w-[680px] rounded-full bg-[radial-gradient(circle,var(--violet),transparent_62%)] opacity-50 blur-[110px]" />

      {/* Edge vignette for legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,transparent_0%,rgba(10,10,15,0.5)_72%,rgba(10,10,15,0.92)_100%)]" />
    </div>
  )
}
