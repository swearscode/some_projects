import { useEffect, useState } from "react"
import { useDebounce } from "./useDebounce"
import {
  createNode,
  updateNode,
  deleteNodeRecursive,
  getNodesByMap
} from "../services/nodes.service"

export function useNodes({ mapId }) {
  const [nodes, setNodes] = useState([])
  const [expanded, setExpanded] = useState(new Set())

  const debounce = useDebounce()

  // Initial load
  useEffect(() => {
    if (!mapId) return
    setNodes(getNodesByMap(mapId))
  }, [mapId])

  function refresh() {
    setNodes(getNodesByMap(mapId))
  }

  function addNode({ text, parentId = null, position }) {
    debounce(() => {
      createNode({ text, parentId, mapId, position })
      refresh()
    })
  }

  function editNode(id, text) {
    debounce(() => {
      updateNode(id, { text })
      refresh()
    })
  }

  function deleteNode(id) {
    deleteNodeRecursive(id)
    refresh()
  }

  function toggleExpand(id) {
    setExpanded(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return {
    nodes,
    expanded,
    addNode,
    editNode,
    deleteNode,
    toggleExpand
  }
}
