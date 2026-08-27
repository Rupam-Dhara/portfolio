import { useEffect, useState } from 'react'

export default function TypedRoles({ roles, typingSpeed = 55, pause = 1400 }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex % roles.length]
    let timeout

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text === '') {
      setDeleting(false)
      setRoleIndex((i) => i + 1)
    } else {
      timeout = setTimeout(() => {
        setText((t) => (deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)))
      }, deleting ? typingSpeed / 2 : typingSpeed)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, roleIndex, roles, typingSpeed, pause])

  return (
    <span className="text-gradient">
      {text}
      <span className="inline-block w-[2px] h-[1em] bg-cyan-accent ml-1 align-middle animate-blink" />
    </span>
  )
}
