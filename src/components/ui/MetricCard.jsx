import { useOnScreen } from '../../hooks/useOnScreen'
import { useCountUp } from '../../hooks/useCountUp'
import Sparkline from './Sparkline'

export default function MetricCard({ label, value, suffix = '', decimals = 0, spark, accent = '#3ED9C4' }) {
  const [ref, visible] = useOnScreen({ threshold: 0.4 })
  const animated = useCountUp(value, visible)

  return (
    <div
      ref={ref}
      className="group relative rounded-xl border border-ink-500 bg-ink-800/60 p-4 sm:p-5 backdrop-blur-sm transition-all duration-300 hover:border-cyan-accent/60 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-dim mb-2">{label}</p>
          <p className="font-display text-3xl font-semibold text-mist tabular-nums">
            {animated.toFixed(decimals)}
            <span style={{ color: accent }}>{suffix}</span>
          </p>
        </div>
      </div>
      {spark && (
        <Sparkline points={spark} stroke={accent} className="w-full h-8 mt-3 opacity-80" />
      )}
      <div
        className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"
        style={{ backgroundColor: accent }}
      />
    </div>
  )
}
