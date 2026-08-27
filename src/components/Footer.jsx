export default function Footer() {
  return (
    <footer className="border-t border-ink-500 py-10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs text-dim">
          © {new Date().getFullYear()} Rupam Dhara. Built with React &amp; Tailwind CSS.
        </p>
        <div className="flex items-center gap-5 font-mono text-xs text-dim">
          <a href="mailto:rupamdhara625@gmail.com" className="hover:text-cyan-accent transition-colors">Email</a>
          <a href="#" className="hover:text-cyan-accent transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-cyan-accent transition-colors">GitHub</a>
          <button
            onClick={() => document.getElementById('overview')?.scrollIntoView({ behavior: 'smooth' })}
            className="hover:text-cyan-accent transition-colors"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}
