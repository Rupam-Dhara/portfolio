import { useMemo, useState } from 'react'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

const GROUPS = [
  { key: 'languages', label: 'Languages', items: ['Python', 'SQL', 'JavaScript'] },
  { key: 'analytics', label: 'Data & Analytics', items: ['Excel', 'Pandas', 'NumPy'] },
  { key: 'viz', label: 'Visualization', items: ['Power BI', 'Matplotlib', 'Seaborn'] },
  { key: 'web', label: 'Web Development', items: ['React', 'Node.js', 'HTML', 'CSS'] },
  { key: 'tools', label: 'Tools', items: ['Google Sheets', 'Git', 'GitHub', 'PowerPoint'] },
  { key: 'ai', label: 'AI Tools', items: ['Claude AI', 'Manus AI'] },
]

export default function Skills() {
  const [active, setActive] = useState('all')

  const visibleGroups = useMemo(
    () => (active === 'all' ? GROUPS : GROUPS.filter((g) => g.key === active)),
    [active]
  )

  return (
    <section id="stack" className="relative py-24 sm:py-28 border-t border-ink-500">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="02" label="Tech stack" title="Query the toolkit" />
        </Reveal>

        <Reveal delay={80}>
          <div className="flex flex-wrap gap-2 mb-10 font-mono text-xs">
            <button
              onClick={() => setActive('all')}
              className={`px-3.5 py-1.5 rounded-full border transition-colors duration-300 uppercase tracking-wider ${
                active === 'all'
                  ? 'bg-cyan-accent text-ink-900 border-cyan-accent'
                  : 'border-ink-500 text-dim hover:text-mist hover:border-mist/40'
              }`}
            >
              SELECT * FROM skills
            </button>
            {GROUPS.map((g) => (
              <button
                key={g.key}
                onClick={() => setActive(g.key)}
                className={`px-3.5 py-1.5 rounded-full border transition-colors duration-300 uppercase tracking-wider ${
                  active === g.key
                    ? 'bg-cyan-accent text-ink-900 border-cyan-accent'
                    : 'border-ink-500 text-dim hover:text-mist hover:border-mist/40'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleGroups.map((g, gi) => (
            <Reveal key={g.key} delay={gi * 60}>
              <div className="h-full rounded-xl border border-ink-500 bg-ink-800/50 p-5 hover:border-cyan-accent/50 transition-colors duration-300">
                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-accent mb-4">
                  WHERE category = '{g.label}'
                </p>
                <div className="flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1.5 rounded-md bg-ink-700 border border-ink-500 text-sm text-mist hover:border-cyan-accent hover:text-cyan-accent transition-colors duration-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
