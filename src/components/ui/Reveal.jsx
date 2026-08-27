import { useOnScreen } from '../../hooks/useOnScreen'

export default function Reveal({ children, delay = 0, className = '', y = 24 }) {
  const [ref, visible] = useOnScreen({ threshold: 0.15 })
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${y}px)`,
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  )
}
