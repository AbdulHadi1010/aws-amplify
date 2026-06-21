import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { BorderBeamButton } from "@/components/ui/border-beam-button";
import { BrowserWindow } from "@/components/ui/mock-browser-window";
import { useReducedMotion } from "@/hooks/useReducedMotion";

function scrollToId(id: string) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = root.current;
    if (!el || reduced) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-hero]", el);
      gsap.set(items, { opacity: 0, y: 24 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.15,
      });
    }, el);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <header
      id="top"
      ref={root}
      className="relative flex min-h-svh items-center px-[clamp(20px,5vw,56px)] pb-20 pt-32"
    >
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div>
          <p
            data-hero
            className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground"
          >
            AWS Amplify · Full-stack platform
          </p>
          <h1
            data-hero
            className="mt-5 max-w-[16ch] font-display text-[clamp(2.6rem,8vw,5rem)] font-bold leading-[1.05]"
          >
            Ship a full app from a{" "}
            <span className="grad-text">git push with Amplify</span>.
          </h1>
          <p
            data-hero
            className="mt-7 max-w-[52ch] text-[clamp(1.05rem,2vw,1.2rem)] text-muted-foreground"
          >
            Amplify is AWS&apos;s platform for building and hosting full-stack
            web apps. Connect a repository and it builds your frontend,
            provisions your backend, and serves it on a global CDN — every push
            redeploys.
          </p>
          <div data-hero className="mt-9 flex flex-wrap items-center gap-3.5">
            <BorderBeamButton
              colorVariant="sunset"
              beamSize="md"
              size="lg"
              className="rounded-xl bg-[linear-gradient(120deg,var(--coral),var(--violet))] px-7 text-[0.95rem] font-semibold text-white hover:opacity-95"
              onClick={() => scrollToId("deploy")}
            >
              See the deploy path
            </BorderBeamButton>
            <button
              onClick={() => scrollToId("idea")}
              className="rounded-xl border border-white/15 bg-white/[0.03] px-6 py-[0.7rem] text-[0.95rem] font-semibold text-foreground transition hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              How it works
            </button>
          </div>
        </div>

        {/* Live-URL product mock */}
        <div data-hero className="relative">
          <BrowserWindow
            variant="chrome"
            url="https://main.d3k2x9.amplifyapp.com"
            size="lg"
            className="shadow-2xl shadow-black/50"
          >
            <div className="bg-panel p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-display text-sm font-semibold">
                  <span className="grad-bg size-2 rounded-full" />
                  notes.app
                </div>
                <div className="grad-bg rounded-full px-3 py-1 text-xs font-medium text-white">
                  Deployed
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-2.5 w-1/3 rounded bg-foreground/15" />
                <div className="h-2 w-full rounded bg-foreground/10" />
                <div className="h-2 w-4/5 rounded bg-foreground/10" />
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="rounded-lg border border-line bg-ink/40 p-3"
                  >
                    <div className="grad-bg mb-3 size-6 rounded-md opacity-80" />
                    <div className="h-1.5 w-3/4 rounded bg-foreground/15" />
                    <div className="mt-2 h-1.5 w-1/2 rounded bg-foreground/10" />
                  </div>
                ))}
              </div>
            </div>
          </BrowserWindow>
          <p className="mt-3 text-center font-mono text-xs text-muted-foreground">
            Your app, live on an amplifyapp.com URL
          </p>
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollToId("idea")}
        aria-label="Scroll to explore"
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2.5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md p-1"
      >
        <span>Scroll to explore</span>
        <span className="relative h-9 w-[22px] rounded-xl border border-line">
          <span className="grad-bg absolute left-1/2 top-[7px] -ml-[2px] h-[7px] w-1 rounded animate-scrollcue" />
        </span>
      </button>
    </header>
  );
}
