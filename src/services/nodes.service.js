const STORAGE_KEY = "mindmap_nodes"

/**
 * Read all nodes
 */
function readNodes() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

/**
 * Write all nodes
 */
function writeNodes(nodes) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nodes))
}

/**
 * Create a node
 */
export function createNode({
  text,
  parentId = null,
  mapId,
  position
}) {
  const nodes = readNodes()

  const node = {
    id: crypto.randomUUID(),
    text,
    parentId,
    mapId,
    position,
    createdAt: Date.now()
  }

  nodes.push(node)
  writeNodes(nodes)

  return node
}

/**
 * Update node fields
 */
export function updateNode(id, updates) {
  const nodes = readNodes()
  const index = nodes.findIndex(n => n.id === id)
  if (index === -1) return

  nodes[index] = { ...nodes[index], ...updates }
  writeNodes(nodes)
}

/**
 * Delete node + all children (recursive)
 */
export function deleteNodeRecursive(nodeId) {
  const nodes = readNodes()
  const toDelete = new Set([nodeId])

  let changed = true
  while (changed) {
    changed = false
    nodes.forEach(n => {
      if (toDelete.has(n.parentId)) {
        if (!toDelete.has(n.id)) {
          toDelete.add(n.id)
          changed = true
        }
      }
    })
  }

  const remaining = nodes.filter(n => !toDelete.has(n.id))
  writeNodes(remaining)
}

/**
 * Get nodes for a map
 */
export function getNodesByMap(mapId) {
  return readNodes().filter(n => n.mapId === mapId)
}
