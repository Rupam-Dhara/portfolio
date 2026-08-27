import { useState } from 'react'
import Reveal from './ui/Reveal'
import SectionLabel from './ui/SectionLabel'

const SHEET_ENDPOINT = import.meta.env.VITE_GOOGLE_SCRIPT_URL || ''

const STATUS = {
  idle: 'idle',
  sending: 'sending',
  success: 'success',
  error: 'error',
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(STATUS.idle)
  const [log, setLog] = useState([
    '> contact form initialized',
    '> waiting for input...',
  ])

  const pushLog = (line) => setLog((l) => [...l.slice(-4), line])

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()

    if (!form.name || !form.email || !form.message) {
      pushLog('> ERROR: all fields are required')
      setStatus(STATUS.error)
      return
    }

    if (!SHEET_ENDPOINT) {
      pushLog('> ERROR: VITE_GOOGLE_SCRIPT_URL is not configured')
      setStatus(STATUS.error)
      return
    }

    setStatus(STATUS.sending)
    pushLog(`> POST ${'/exec'} { name, email, message }`)

    try {
      const body = new URLSearchParams({
        name: form.name,
        email: form.email,
        message: form.message,
        source: 'portfolio-site',
        timestamp: new Date().toISOString(),
      })

      // Apps Script web apps don't return CORS headers for readable responses,
      // so we fire the request in no-cors mode and treat a resolved fetch as
      // success. application/x-www-form-urlencoded is a CORS-safelisted
      // content type (no preflight) AND the one Apps Script auto-parses into
      // e.parameter on the server, so keep this exact content type.
      await fetch(SHEET_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })

      pushLog('> 202 accepted — row appended to Google Sheet')
      setStatus(STATUS.success)
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      pushLog(`> 500 failed — ${err.message}`)
      setStatus(STATUS.error)
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28 border-t border-ink-500">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Reveal>
          <SectionLabel index="06" label="Get in touch" title="Send data, get a reply" />
        </Reveal>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-8">
          <Reveal>
            <form onSubmit={onSubmit} className="rounded-2xl border border-ink-500 bg-ink-800/60 p-6 sm:p-8 space-y-5">
              <div>
                <label htmlFor="name" className="font-mono text-[11px] uppercase tracking-widest text-dim">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  type="text"
                  placeholder="Your full name"
                  className="mt-2 w-full rounded-lg bg-ink-900 border border-ink-500 px-4 py-3 text-mist placeholder:text-dim/60 focus:border-cyan-accent outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-[11px] uppercase tracking-widest text-dim">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  type="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-lg bg-ink-900 border border-ink-500 px-4 py-3 text-mist placeholder:text-dim/60 focus:border-cyan-accent outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="message" className="font-mono text-[11px] uppercase tracking-widest text-dim">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  placeholder="Tell me about the data problem you're solving..."
                  className="mt-2 w-full rounded-lg bg-ink-900 border border-ink-500 px-4 py-3 text-mist placeholder:text-dim/60 focus:border-cyan-accent outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === STATUS.sending}
                className="w-full inline-flex items-center justify-center gap-2 bg-cyan-accent text-ink-900 font-semibold px-6 py-3.5 rounded-lg hover:bg-mist transition-colors duration-300 disabled:opacity-60"
              >
                {status === STATUS.sending ? 'Sending…' : 'Send message'}
              </button>

              {status === STATUS.success && (
                <p className="text-cyan-accent text-sm font-mono">✓ Message logged — I'll reply within a day.</p>
              )}
              {status === STATUS.error && (
                <p className="text-coral-accent text-sm font-mono">✕ Something needs fixing — see console log →</p>
              )}
            </form>
          </Reveal>

          <Reveal delay={100}>
            <div className="h-full rounded-2xl border border-ink-500 bg-[#0A0F1A] p-6 sm:p-8 font-mono text-sm flex flex-col">
              <div className="flex items-center gap-1.5 mb-5">
                <span className="w-3 h-3 rounded-full bg-coral-accent/70" />
                <span className="w-3 h-3 rounded-full bg-amber-accent/70" />
                <span className="w-3 h-3 rounded-full bg-cyan-accent/70" />
                <span className="ml-3 text-dim text-xs uppercase tracking-widest">console</span>
              </div>
              <div className="flex-1 space-y-2">
                {log.map((line, i) => (
                  <p key={i} className="text-dim">
                    {line}
                  </p>
                ))}
                <p className="text-cyan-accent">
                  <span className="animate-blink">▊</span>
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-ink-600 text-dim text-xs leading-relaxed">
                Submissions are appended directly to a Google Sheet through a Google Apps
                Script endpoint — no database, no server to maintain.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
