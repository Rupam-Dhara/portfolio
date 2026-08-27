import { useState } from 'react'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'
import Sparkline from './ui/Sparkline'

const PROJECTS = [
  {
    id: 'coffee',
    title: 'Coffee Shop Sales Analysis',
    stack: ['SQL', 'Power BI', 'Power Query'],
    summary: 'Turning raw POS data into a KPI dashboard leadership actually opens.',
    accent: '#3ED9C4',
    spark: [4, 6, 5, 8, 9, 7, 11, 10, 13],
    points: [
      'Used SQL JOINs, GROUP BY and aggregations to surface sales trends across stores.',
      'Cleaned and reshaped raw data with Power Query for a reliable ETL pipeline.',
      'Built an interactive Power BI dashboard with KPIs, slicers and filters.',
      'Tracked Revenue, Average Order Value and Sales Growth for the business team.',
    ],
  },
  {
    id: 'retail',
    title: 'Retail Sales Performance Analysis',
    stack: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    summary: 'An EDA pass that turns messy retail exports into a clear growth story.',
    accent: '#F2B84B',
    spark: [10, 8, 9, 7, 11, 9, 12, 14, 13],
    points: [
      'Ran exploratory data analysis on retail sales data to find trends and patterns.',
      'Cleaned the dataset — handled missing values and removed duplicate records.',
      'Used Pandas and NumPy for transformation, aggregation and analysis.',
      'Visualized findings with Matplotlib and Seaborn to support business decisions.',
    ],
  },
]

function ProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <Reveal delay={index * 100}>
      <div
        className="group [perspective:1500px] h-full cursor-pointer select-none"
        onClick={() => setFlipped((f) => !f)}
      >
        <div
          className="relative h-full min-h-[22rem] transition-transform duration-700 [transform-style:preserve-3d]"
          style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        >
          {/* Front */}
          <div
            className="absolute inset-0 rounded-2xl border border-ink-500 bg-ink-800/60 p-6 sm:p-7 flex flex-col [backface-visibility:hidden]"
          >
            <div className="flex items-center justify-between mb-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-dim">
                Project 0{index + 1}
              </span>
              <span
                className="w-2 h-2 rounded-full animate-pulse-slow"
                style={{ backgroundColor: project.accent }}
              />
            </div>

            <h3 className="font-display text-2xl text-mist mb-3">{project.title}</h3>
            <p className="text-dim text-sm sm:text-base leading-relaxed mb-6">{project.summary}</p>

            <Sparkline points={project.spark} stroke={project.accent} className="w-full h-14 mb-6" />

            <div className="mt-auto flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="px-2.5 py-1 rounded-md bg-ink-700 border border-ink-500 text-xs font-mono text-mist"
                >
                  {s}
                </span>
              ))}
            </div>

            <p className="mt-6 font-mono text-[11px] text-dim uppercase tracking-widest">
              Tap card to inspect →
            </p>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 rounded-2xl border p-6 sm:p-7 flex flex-col [backface-visibility:hidden]"
            style={{
              transform: 'rotateY(180deg)',
              borderColor: project.accent,
              backgroundColor: '#0F1626',
            }}
          >
            <span className="font-mono text-[11px] uppercase tracking-widest text-dim mb-4">
              Breakdown
            </span>
            <ul className="space-y-3 flex-1">
              {project.points.map((p, i) => (
                <li key={i} className="flex gap-3 text-sm sm:text-[0.95rem] text-mist leading-relaxed">
                  <span className="font-mono mt-0.5" style={{ color: project.accent }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {p}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[11px] text-dim uppercase tracking-widest">
              Tap to flip back
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28 border-t border-ink-500">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="04" label="Selected work" title="Projects worth flipping over" />
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
