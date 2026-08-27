import { useEffect, useState } from 'react'

const LINKS = [
  { id: 'overview', label: 'Overview' },
  { id: 'stack', label: 'Stack' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar() {
  const [active, setActive] = useState('overview')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const goto = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-900/85 backdrop-blur-md border-b border-ink-500' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => goto('overview')}
          className="font-mono text-sm text-mist flex items-center gap-2 group"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-accent animate-pulse-slow" />
          <span className="text-dim">rupam</span>
          <span className="text-mist">.dashboard()</span>
        </button>

        <div className="hidden md:flex items-center gap-1 rounded-full border border-ink-500 bg-ink-800/50 p-1">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goto(l.id)}
              className={`relative px-4 py-1.5 text-xs font-mono uppercase tracking-wider rounded-full transition-colors duration-300 ${
                active === l.id ? 'text-ink-900' : 'text-dim hover:text-mist'
              }`}
            >
              {active === l.id && (
                <span className="absolute inset-0 bg-cyan-accent rounded-full -z-10" />
              )}
              {l.label}
            </button>
          ))}
        </div>

        <a
          href="mailto:rupamdhara625@gmail.com"
          className="hidden md:inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider border border-cyan-accent/50 text-cyan-accent px-4 py-2 rounded-full hover:bg-cyan-accent hover:text-ink-900 transition-colors duration-300"
        >
          Say Hello
        </a>

        <button
          className="md:hidden text-mist"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <div className="w-6 flex flex-col gap-1.5">
            <span className={`h-0.5 bg-mist transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`h-0.5 bg-mist transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`h-0.5 bg-mist transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-ink-900/95 backdrop-blur-md border-b border-ink-500 px-5 pb-5 pt-2 flex flex-col gap-1">
          {LINKS.map((l) => (
            <button
              key={l.id}
              onClick={() => goto(l.id)}
              className={`text-left px-3 py-2.5 rounded-lg text-sm font-mono uppercase tracking-wider ${
                active === l.id ? 'bg-cyan-accent text-ink-900' : 'text-dim'
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      )}
    </header>
  )
}
