import Reveal from './ui/Reveal'
import MetricCard from './ui/MetricCard'
import TypedRoles from './ui/TypedRoles'
import profile from '../assets/profile.jpg'

const METRICS = [
  { label: 'Yrs in MIS/Analytics', value: 1, suffix: '+', accent: '#3ED9C4', spark: [2, 4, 3, 6, 8, 7, 10] },
  { label: 'KPI Dashboards Shipped', value: 12, suffix: '+', accent: '#F2B84B', spark: [3, 5, 4, 7, 6, 9, 12] },
  { label: 'APIs Automated', value: 2, suffix: '', accent: '#F2705E', spark: [1, 1, 2, 2, 2, 2, 2] },
  { label: 'CGPA · B.Tech ECE', value: 7.66, decimals: 2, suffix: '', accent: '#3ED9C4', spark: [6, 6.5, 7, 7.2, 7.4, 7.5, 7.66] },
]

export default function Hero() {
  return (
    <section id="overview" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <div className="absolute -top-24 right-0 w-[28rem] h-[28rem] bg-cyan-accent/10 rounded-full blur-[120px]" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-ink-500 bg-ink-800/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-widest text-dim mb-7">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent animate-pulse-slow" />
                System status: available for hire
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-mist">
                Rupam Dhara turns
                <br />
                raw data into
                <br />
                <TypedRoles roles={['decisions.', 'dashboards.', 'revenue signals.', 'clean pipelines.']} />
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-lg text-dim text-base sm:text-lg leading-relaxed">
                Data Analyst working across Excel, SQL, Power BI and Python — cleaning messy
                leads, automating collection with the Facebook Graph API, and shipping
                dashboards that MIS teams actually check every morning.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center gap-2 bg-cyan-accent text-ink-900 font-semibold px-6 py-3 rounded-lg hover:bg-mist transition-colors duration-300"
                >
                  View the work
                  <span aria-hidden>→</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="inline-flex items-center gap-2 border border-ink-500 text-mist px-6 py-3 rounded-lg hover:border-cyan-accent transition-colors duration-300"
                >
                  Start a project
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-dim">
                <span>Kolkata, India</span>
                <span className="w-1 h-1 rounded-full bg-ink-500" />
                <a href="mailto:rupamdhara625@gmail.com" className="hover:text-cyan-accent transition-colors">rupamdhara625@gmail.com</a>
                <span className="w-1 h-1 rounded-full bg-ink-500" />
                <span>+91 91636 00641</span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="relative">
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan-accent/20 via-transparent to-amber-accent/10 blur-2xl" />
              <div className="relative rounded-[1.75rem] border border-ink-500 bg-ink-800/70 p-3">
                <div className="rounded-[1.4rem] overflow-hidden border border-ink-600">
                  <img
                    src={profile}
                    alt="Portrait of Rupam Dhara"
                    className="w-full h-full object-cover aspect-[4/5]"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between px-1.5 pb-1 font-mono text-[10px] uppercase tracking-widest text-dim">
                  <span>rupam_dhara.jpg</span>
                  <span className="text-cyan-accent">verified</span>
                </div>
              </div>

              <div className="absolute -left-8 bottom-8 hidden sm:block rounded-xl border border-ink-500 bg-ink-900/90 backdrop-blur px-3.5 py-2.5 shadow-xl">
                <p className="font-mono text-[10px] uppercase tracking-widest text-dim mb-1">Now building</p>
                <p className="font-display text-sm text-mist">LMS video repository</p>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {METRICS.map((m) => (
              <MetricCard key={m.label} {...m} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
