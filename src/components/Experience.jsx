import { useState } from 'react'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

const LOG = [
  {
    tag: 'a1f9c2',
    title: 'Automated marketing data collection',
    detail:
      'Connected the Facebook Graph API to Google Sheets to pull reach, impressions and lead data automatically, cutting out manual daily reporting.',
  },
  {
    tag: 'b7d341',
    title: 'Diagnosed lead loss & drop-out',
    detail:
      'Analyzed marketing and lead-generation data end to end to surface where leads were being lost, where they dropped out, and which stages hurt conversion most.',
  },
  {
    tag: 'c02e88',
    title: 'Built a CRM-layer lead management system',
    detail:
      'Designed a lightweight CRM layer to organize leads, flag the most promising ones, and keep lead data clean and usable for the team.',
  },
  {
    tag: 'd51ab0',
    title: 'Shipped duplicate-lead detection logic',
    detail:
      'Implemented matching logic that catches duplicate lead records before they pollute reporting, materially improving data accuracy.',
  },
  {
    tag: 'e9f120',
    title: 'Dashboards for reach, engagement & conversions',
    detail:
      'Built ongoing dashboards tracking reach, impressions, engagement, leads and conversions so the team has a single source of truth for KPIs.',
  },
  {
    tag: 'f30c76',
    title: 'Shipped academy.neurodevelopment.in',
    detail:
      'Built and deployed a custom LMS video repository for managing and accessing company training content, used Claude AI-assisted development to move faster.',
    link: 'https://academy.neurodevelopment.in',
  },
  {
    tag: '1a44de',
    title: 'Shipped sos.neurodevelopment.in',
    detail:
      'Built and deployed a lead-generation landing page to support marketing campaigns and acquisition efforts.',
    link: 'https://sos.neurodevelopment.in',
  },
]

export default function Experience() {
  const [openTag, setOpenTag] = useState(LOG[0].tag)

  return (
    <section id="experience" className="relative py-24 sm:py-28 border-t border-ink-500">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="03" label="Work log" title="MIS Analyst · Institute of Neurodevelopment" />
        </Reveal>

        <Reveal delay={60}>
          <div className="flex flex-wrap items-center gap-3 mb-10 font-mono text-xs text-dim">
            <span className="px-3 py-1 rounded-full border border-ink-500">2026 — Present</span>
            <span className="px-3 py-1 rounded-full border border-cyan-accent/40 text-cyan-accent">HEAD → main</span>
          </div>
        </Reveal>

        <div className="border-l border-ink-500 ml-2 sm:ml-4">
          {LOG.map((entry, i) => {
            const isOpen = openTag === entry.tag
            return (
              <Reveal key={entry.tag} delay={i * 50}>
                <div className="relative pl-8 sm:pl-10 pb-3">
                  <span className="absolute -left-[7px] top-1.5 w-3 h-3 rounded-full bg-ink-800 border-2 border-cyan-accent" />
                  <button
                    onClick={() => setOpenTag(isOpen ? null : entry.tag)}
                    className="w-full text-left group"
                  >
                    <div className="flex items-center gap-3 flex-wrap py-3">
                      <span className="font-mono text-xs text-amber-accent">#{entry.tag}</span>
                      <h3 className="font-display text-lg text-mist group-hover:text-cyan-accent transition-colors">
                        {entry.title}
                      </h3>
                      <span className={`ml-auto text-dim transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>+</span>
                    </div>
                  </button>
                  <div
                    className="grid overflow-hidden transition-all duration-300"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="text-dim text-sm sm:text-base leading-relaxed pb-4 max-w-2xl">
                        {entry.detail}
                      </p>
                      {entry.link && (
                        <a
                          href={entry.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-accent hover:underline mb-4"
                        >
                          {entry.link.replace('https://', '')} <span aria-hidden>↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
