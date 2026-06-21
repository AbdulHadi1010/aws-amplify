import { CodeBlock } from '@/components/ui/code-block'
import { useReveal } from '@/hooks/useReveal'

const AMPLIFY_YML = `version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist   # Vite outputs here
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*`

const STEPS = [
  {
    title: 'Push your code to a git provider',
    body: 'Get your project onto GitHub, GitLab, Bitbucket, or AWS CodeCommit. Amplify deploys from a branch in that repo.',
  },
  {
    title: 'Create a new app → Deploy with Git',
    body: 'In the Amplify console, choose “Create new app”, pick “Deploy with Git”, and authorize access to your repository and branch.',
  },
  {
    title: 'Confirm the build settings',
    body: 'Amplify auto-detects your framework and proposes an amplify.yml. Check the build command and the output directory it will publish.',
  },
  {
    title: 'Add environment variables, then deploy',
    body: 'Enter any environment variables your build needs, then save and deploy. Amplify runs the build and puts your app online.',
  },
  {
    title: 'Connect a custom domain',
    body: 'Add your domain and Amplify provisions the TLS certificate and DNS records. From here on, every push to the branch auto-redeploys.',
  },
]

export default function DeploySteps() {
  const reveal = useReveal<HTMLElement>()

  return (
    <section
      id="deploy"
      ref={reveal}
      className="px-[clamp(20px,5vw,56px)] py-[clamp(72px,12vh,140px)]"
    >
      <div className="mx-auto max-w-[1120px]">
        <p
          data-reveal
          className="mb-[18px] font-mono text-sm uppercase tracking-[0.1em] text-coral"
        >
          04 — The GUI deploy path
        </p>
        <h2
          data-reveal
          className="max-w-[18ch] text-[clamp(1.9rem,4.5vw,3rem)] font-semibold"
        >
          From repo to live URL, in the console.
        </h2>
        <p
          data-reveal
          className="mt-5 max-w-[60ch] text-[1.06rem] text-muted-foreground"
        >
          You don’t need the CLI to ship. Here’s the click-through path in the
          Amplify console, start to finish.
        </p>

        <ol className="mt-14 flex flex-col">
          {STEPS.map((step, i) => (
            <li
              key={step.title}
              data-reveal
              className="flex items-start gap-7 border-t border-line py-7 last:border-b max-[600px]:gap-4"
            >
              <span
                aria-hidden="true"
                className="grad-text w-[1.6em] flex-none font-display text-[clamp(2.4rem,6vw,3.6rem)] font-bold leading-none"
              >
                {i + 1}
              </span>
              <div className="flex-1">
                <h3 className="text-[1.3rem] font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-[62ch] text-muted-foreground">
                  {step.body}
                </p>

                {i === 2 && (
                  <div className="mt-5 max-w-[640px]">
                    <CodeBlock
                      code={AMPLIFY_YML}
                      language="yaml"
                    />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
