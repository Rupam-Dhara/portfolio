export default function SectionLabel({ index, label, title }) {
  return (
    <div className="flex items-end justify-between gap-4 mb-10 flex-wrap">
      <div>
        <p className="font-mono text-xs tracking-[0.3em] text-cyan-accent uppercase mb-3">
          {index} · {label}
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-mist">
          {title}
        </h2>
      </div>
      <div className="hidden sm:block h-px flex-1 bg-ink-500 max-w-xs" />
    </div>
  )
}
