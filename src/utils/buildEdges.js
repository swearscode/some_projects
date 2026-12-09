export function buildEdges(nodes, expandedSet) {
  return nodes
    .filter(n => n.parentId && expandedSet.has(n.parentId))
    .map(n => ({
      from: n.parentId,
      to: n.id
    }))
}
