import { Rocket, Database, ShieldCheck, FolderUp, Zap, Globe } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import {
  TextureCard,
  TextureCardContent,
  TextureCardHeader,
  TextureCardTitle,
} from '@/components/ui/texture-card'
import { useReveal } from '@/hooks/useReveal'

type Feature = {
  icon: LucideIcon
  title: string
  body: string
}

const FEATURES: Feature[] = [
  {
    icon: Rocket,
    title: 'Hosting & CI/CD',
    body: 'Connect a branch and every push builds and deploys automatically to a global CDN over HTTPS, with instant rollbacks.',
  },
  {
    icon: Database,
    title: 'Data & APIs',
    body: 'Define a data model and Amplify provisions a GraphQL API backed by DynamoDB, with real-time and offline support.',
  },
  {
    icon: ShieldCheck,
    title: 'Authentication',
    body: 'Sign-up, sign-in, and access control powered by Amazon Cognito — email, social, and multi-factor login.',
  },
  {
    icon: FolderUp,
    title: 'File Storage',
    body: 'Upload and serve user files on Amazon S3 with per-user access rules, straight from your frontend.',
  },
  {
    icon: Zap,
    title: 'Serverless Functions',
    body: 'Run custom backend logic on AWS Lambda for the things your data and auth layers don’t cover.',
  },
  {
    icon: Globe,
    title: 'Custom Domains',
    body: 'Point your own domain at an app and Amplify provisions the TLS certificate and DNS records for you.',
  },
]

export default function Features() {
  const reveal = useReveal<HTMLElement>()

  return (
    <section
      id="features"
      ref={reveal}
      className="px-[clamp(20px,5vw,56px)] py-[clamp(72px,12vh,140px)]"
    >
      <div className="mx-auto max-w-[1120px]">
        <p
          data-reveal
          className="mb-[18px] font-mono text-sm uppercase tracking-[0.1em] text-coral"
        >
          02 — Features
        </p>
        <h2
          data-reveal
          className="max-w-[18ch] text-[clamp(1.9rem,4.5vw,3rem)] font-semibold"
        >
          Everything a full-stack app needs.
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-[60ch] text-[1.06rem] text-muted-foreground"
        >
          Each capability maps to a managed AWS service, so you describe what you
          want and Amplify wires up the infrastructure behind it.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-5 max-[860px]:grid-cols-1">
          {FEATURES.map(({ icon: Icon, title, body }) => (
            <div key={title} data-reveal>
              <TextureCard className="h-full transition-transform duration-300 hover:-translate-y-1.5">
                <TextureCardHeader className="px-6 pt-6">
                  <span className="grad-bg mb-4 inline-flex size-11 items-center justify-center rounded-xl text-white shadow-[0_8px_20px_rgba(124,92,255,0.35)]">
                    <Icon className="size-5" strokeWidth={2} />
                  </span>
                  <TextureCardTitle className="pl-0 text-foreground">
                    {title}
                  </TextureCardTitle>
                </TextureCardHeader>
                <TextureCardContent className="px-6 pb-6 pt-2">
                  <p className="text-[0.98rem] text-muted-foreground">{body}</p>
                </TextureCardContent>
              </TextureCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
