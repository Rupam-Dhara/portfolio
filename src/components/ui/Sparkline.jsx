export default function Sparkline({ points, className = '', stroke = '#3ED9C4' }) {
  const width = 120
  const height = 36
  const max = Math.max(...points)
  const min = Math.min(...points)
  const range = max - min || 1
  const step = width / (points.length - 1)

  const coords = points.map((p, i) => {
    const x = i * step
    const y = height - ((p - min) / range) * height
    return `${x},${y}`
  })

  const path = `M${coords.join(' L')}`
  const areaPath = `${path} L${width},${height} L0,${height} Z`

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} preserveAspectRatio="none">
      <path d={areaPath} fill={stroke} opacity="0.12" />
      <path d={path} fill="none" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
