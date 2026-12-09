export function layoutNodes(nodes, rootId, center = { x: 400, y: 300 }) {
  const levelMap = {}
  const byParent = {}

  nodes.forEach(n => {
    if (!byParent[n.parentId]) byParent[n.parentId] = []
    byParent[n.parentId].push(n)
  })

  function walk(id, depth = 0) {
    if (!byParent[id]) return
    levelMap[id] = depth
    byParent[id].forEach(child => walk(child.id, depth + 1))
  }

  walk(rootId)

  return nodes.map((node, i) => {
    const depth = levelMap[node.parentId] ?? 0
    const angle = (i / nodes.length) * Math.PI * 2
    const radius = 120 * (depth + 1)

    return {
      ...node,
      position: {
        x: center.x + Math.cos(angle) * radius,
        y: center.y + Math.sin(angle) * radius
      }
    }
  })
}
