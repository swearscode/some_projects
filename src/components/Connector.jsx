export default function Connector({ nodes = [] }) {
  // Build simple straight-line connections from child to parent
  const lines = nodes
    .filter(n => n.parentId)
    .map((n) => {
      const parent = nodes.find(p => p.id === n.parentId)
      if (!parent || !parent.position || !n.position) return null
      const x1 = parent.position.x + 40
      const y1 = parent.position.y + 16
      const x2 = n.position.x + 40
      const y2 = n.position.y + 16
      return `M ${x1} ${y1} L ${x2} ${y2}`
    })
    .filter(Boolean)

  return (
    <g>
      {lines.map((d, i) => (
        <path key={i} d={d} stroke="#888" fill="none" strokeWidth="1" />
      ))}
    </g>
  )
}
