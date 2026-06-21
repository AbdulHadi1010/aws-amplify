import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Monitor } from "lucide-react";
import {
  AwsAmplify,
  AwsCodeCommit,
  AmazonCloudFront,
  AmazonCognito,
  AwsAppSync,
  AmazonDynamoDb,
  AwsLambda,
  AmazonSimpleStorageService,
  AmazonRoute53,
} from "@nxavis/aws-icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useReveal } from "@/hooks/useReveal";

gsap.registerPlugin(ScrollTrigger);

// Design canvas — nodes & connectors share this coordinate space, then the
// whole thing is scaled to fit the available width.
const CW = 960;
const CH = 640;

type IconCmp = React.ComponentType<{ size?: number | string }>;

type Node = {
  id: string;
  x: number;
  y: number;
  label: string;
  sub: string;
  Icon: IconCmp;
};

const NODES: Node[] = [
  {
    id: "dev",
    x: 110,
    y: 170,
    label: "Your repo",
    sub: "git push",
    Icon: AwsCodeCommit,
  },
  {
    id: "amplify",
    x: 330,
    y: 170,
    label: "Amplify",
    sub: "Build & CI/CD",
    Icon: AwsAmplify,
  },
  {
    id: "cdn",
    x: 560,
    y: 170,
    label: "CloudFront",
    sub: "Global CDN",
    Icon: AmazonCloudFront,
  },
  {
    id: "app",
    x: 850,
    y: 170,
    label: "Your app",
    sub: "Live URL",
    Icon: Monitor as IconCmp,
  },
  {
    id: "domain",
    x: 560,
    y: 58,
    label: "Route 53 + ACM",
    sub: "Domain + SSL",
    Icon: AmazonRoute53,
  },
  {
    id: "auth",
    x: 175,
    y: 442,
    label: "Cognito",
    sub: "Auth",
    Icon: AmazonCognito,
  },
  {
    id: "api",
    x: 395,
    y: 442,
    label: "AppSync",
    sub: "GraphQL API",
    Icon: AwsAppSync,
  },
  {
    id: "fn",
    x: 615,
    y: 442,
    label: "Lambda",
    sub: "Functions",
    Icon: AwsLambda,
  },
  {
    id: "storage",
    x: 815,
    y: 442,
    label: "S3",
    sub: "Storage",
    Icon: AmazonSimpleStorageService,
  },
  {
    id: "db",
    x: 395,
    y: 582,
    label: "DynamoDB",
    sub: "Data",
    Icon: AmazonDynamoDb,
  },
];

const PATHS: { id: string; d: string }[] = [
  { id: "dev-amplify", d: "M110 170 L330 170" },
  { id: "amplify-cdn", d: "M330 170 L560 170" },
  { id: "cdn-app", d: "M560 170 L850 170" },
  { id: "domain-cdn", d: "M560 58 L560 170" },
  { id: "amplify-bus", d: "M330 170 L330 312" },
  { id: "bus", d: "M175 312 L815 312" },
  { id: "drop-auth", d: "M175 312 L175 442" },
  { id: "drop-api", d: "M395 312 L395 442" },
  { id: "drop-fn", d: "M615 312 L615 442" },
  { id: "drop-storage", d: "M815 312 L815 442" },
  { id: "api-db", d: "M395 442 L395 582" },
];

export default function ArchitectureDiagram() {
  const reveal = useReveal<HTMLElement>();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  // Scale the fixed-size canvas to fit the available width.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(() => {
      setScale(Math.min(1, wrap.clientWidth / CW));
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Assemble the diagram on scroll (pinned + scrubbed). Static when reduced
  // motion or on narrow screens.
  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const isMobile = window.matchMedia("(max-width: 860px)").matches;
    const nodes = canvas.querySelectorAll<HTMLElement>("[data-node]");
    const paths = canvas.querySelectorAll<SVGPathElement>("[data-path]");

    if (reduced || isMobile) {
      gsap.set(nodes, { opacity: 1, y: 0, scale: 1 });
      gsap.set(paths, { strokeDashoffset: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(nodes, { opacity: 0, y: 22, scale: 0.9 });
      gsap.set(paths, { strokeDashoffset: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=2600",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      const node = (id: string, pos?: gsap.Position) =>
        tl.to(
          `[data-node="${id}"]`,
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" },
          pos,
        );
      const draw = (id: string, pos?: gsap.Position) =>
        tl.to(
          `[data-path="${id}"]`,
          { strokeDashoffset: 0, duration: 0.5, ease: "none" },
          pos,
        );

      node("dev");
      draw("dev-amplify");
      node("amplify", ">-0.15");
      draw("amplify-cdn");
      node("cdn", ">-0.15");
      node("domain", "<");
      draw("domain-cdn", "<");
      draw("cdn-app");
      node("app", ">-0.15");
      draw("amplify-bus");
      draw("bus", ">-0.05");
      draw("drop-auth");
      node("auth", ">-0.3");
      draw("drop-api", ">-0.15");
      node("api", ">-0.3");
      draw("drop-fn", ">-0.15");
      node("fn", ">-0.3");
      draw("drop-storage", ">-0.15");
      node("storage", ">-0.3");
      draw("api-db", ">-0.1");
      node("db", ">-0.3");
    }, section);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      id="architecture"
      ref={(el) => {
        sectionRef.current = el;
        // Cast 'reveal' to a mutable ref object to satisfy TypeScript
        if (reveal) {
          (reveal as React.MutableRefObject<HTMLElement | null>).current = el;
        }
      }}
      className="flex min-h-screen flex-col justify-center px-[clamp(20px,5vw,56px)] py-[clamp(72px,12vh,140px)]"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <p
          data-reveal
          className="mb-[18px] font-mono text-sm uppercase tracking-[0.1em] text-coral"
        >
          02 — How it fits together
        </p>
        <h2
          data-reveal
          className="max-w-[20ch] text-[clamp(1.9rem,4.5vw,3rem)] font-semibold"
        >
          One push wires up the whole stack.
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-[60ch] text-[1.06rem] text-muted-foreground"
        >
          Keep scrolling — this is the architecture Amplify stands up for you,
          assembling piece by piece from a single commit.
        </p>

        {/* Diagram */}
        <div
          ref={wrapRef}
          className="relative mx-auto mt-12 w-full max-w-[1000px]"
        >
          <div
            style={{ height: CH * scale }}
            aria-label="AWS Amplify architecture: a git push flows into Amplify build and CI/CD, out to CloudFront and your live app, with Route 53 and ACM for the domain, and Cognito, AppSync, DynamoDB, Lambda and S3 as the backend."
          >
            <div
              ref={canvasRef}
              className="absolute left-1/2 top-0 origin-top"
              style={{
                width: CW,
                height: CH,
                transform: `translateX(-50%) scale(${scale})`,
              }}
            >
              {/* Connectors (behind nodes) */}
              <svg
                viewBox={`0 0 ${CW} ${CH}`}
                className="absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="wire" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FF6B4A" />
                    <stop offset="100%" stopColor="#7C5CFF" />
                  </linearGradient>
                </defs>
                {PATHS.map((p) => (
                  <path
                    key={p.id}
                    data-path={p.id}
                    d={p.d}
                    pathLength={1}
                    stroke="url(#wire)"
                    strokeWidth={2.5}
                    strokeLinecap="round"
                    style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
                  />
                ))}
              </svg>

              {/* Nodes */}
              {NODES.map(({ id, x, y, label, sub, Icon }) => (
                <div
                  key={id}
                  data-node={id}
                  className="absolute flex w-[116px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
                  style={{
                    left: `${(x / CW) * 100}%`,
                    top: `${(y / CH) * 100}%`,
                  }}
                >
                  <div className="grid size-[60px] place-items-center rounded-2xl border border-white/12 bg-[#0f0f17]/95 shadow-[0_8px_24px_-8px_rgba(124,92,255,0.5)] backdrop-blur">
                    <Icon size={34} />
                  </div>
                  <div className="text-center leading-tight">
                    <div className="text-[12.5px] font-semibold text-foreground">
                      {label}
                    </div>
                    <div className="font-mono text-[10px] text-muted-foreground">
                      {sub}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
