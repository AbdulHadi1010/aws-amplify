import FractalDotGrid from '@/components/ui/bg-animated-fractal-dot-grid'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Fixed ambient backdrop: two blurred brand blobs plus a calm animated
 * fractal dot grid. The dot grid is skipped under reduced motion.
 */
export default function Background() {
  const reduced = useReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Ambient gradient blobs */}
      <div className="absolute -left-[10vw] -top-[12vw] aspect-square w-[60vw] max-w-3xl rounded-full bg-[radial-gradient(circle,var(--coral),transparent_65%)] opacity-30 blur-[120px]" />
      <div className="absolute right-[-14vw] top-[40vh] aspect-square w-[60vw] max-w-3xl rounded-full bg-[radial-gradient(circle,var(--violet),transparent_65%)] opacity-30 blur-[120px]" />

      {/* Animated dot field */}
      {!reduced && (
        <div className="absolute inset-0 opacity-60">
          <FractalDotGrid
            dotSize={2}
            dotSpacing={34}
            dotOpacity={0.18}
            waveIntensity={3}
            waveRadius={180}
            dotColor="rgba(124, 92, 255, 1)"
            glowColor="rgba(255, 107, 74, 1)"
            enableNoise={false}
            enableMouseGlow={false}
            initialPerformance="low"
          />
        </div>
      )}
    </div>
  )
}
