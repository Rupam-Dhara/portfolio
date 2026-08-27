import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

const CERTS = [
  { title: 'Data Analytics', issuer: 'EME Academy' },
  { title: 'Full Stack Development', issuer: 'Euphoria GenX' },
]

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28 border-t border-ink-500">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="05" label="Foundations" title="Education & certifications" />
        </Reveal>

        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-6">
          <Reveal>
            <div className="h-full rounded-2xl border border-ink-500 bg-ink-800/60 p-7 sm:p-8 flex flex-col justify-between hover:border-cyan-accent/50 transition-colors duration-300">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-cyan-accent mb-3">
                  2021 — 2025
                </p>
                <h3 className="font-display text-2xl text-mist mb-2">
                  B.Tech, Electronics &amp; Communication Engineering
                </h3>
                <p className="text-dim">Gargi Memorial Institute of Technology</p>
              </div>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full border-4 border-ink-500 flex items-center justify-center relative">
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64">
                    <circle cx="32" cy="32" r="28" fill="none" stroke="#22304A" strokeWidth="6" />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      fill="none"
                      stroke="#3ED9C4"
                      strokeWidth="6"
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - 7.66 / 10)}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="font-mono text-xs text-mist">7.66</span>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-dim">CGPA</p>
                  <p className="text-mist text-sm">out of 10.0</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6">
            {CERTS.map((c, i) => (
              <Reveal key={c.title} delay={i * 80}>
                <div className="rounded-2xl border border-ink-500 bg-ink-800/60 p-6 flex items-center gap-4 hover:border-amber-accent/50 transition-colors duration-300">
                  <div className="w-12 h-12 shrink-0 rounded-xl bg-ink-700 border border-ink-500 flex items-center justify-center font-mono text-amber-accent">
                    ✓
                  </div>
                  <div>
                    <p className="font-display text-lg text-mist">{c.title}</p>
                    <p className="font-mono text-xs text-dim uppercase tracking-widest mt-0.5">
                      {c.issuer}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
