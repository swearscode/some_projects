import Node from "./Node"
import Connector from "./Connector"
import { useAuth } from "../hooks/useAuth"
import { useNodes } from "../hooks/useNodes"

export default function Canvas({ mapId }) {
  const { user } = useAuth()
  const userId = user?.id
  const { nodes, addNode, editNode, deleteNode } = useNodes({ mapId, userId })

  return (
    <div className="canvas" style={{ position: "relative", minHeight: 600 }}>
      <svg className="connections" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <Connector nodes={nodes} />
      </svg>

      {nodes.map((n) => (
        <Node
          key={n.id}
          node={n}
          onAddChild={(text, orientation) => {
            const parentPos = n.position || { x: 300, y: 200 }
            let pos
            if (orientation === "left-right") {
              pos = { x: parentPos.x + 140, y: parentPos.y }
            } else if (orientation === "top-down") {
              pos = { x: parentPos.x, y: parentPos.y + 100 }
            } else {
              pos = { x: parentPos.x + 100, y: parentPos.y }
            }
            addNode({ text, parentId: n.id, position: pos })
          }}
          onEdit={(text) => editNode(n.id, text)}
          onDelete={() => deleteNode(n.id)}
          onMove={(pos) => editNode(n.id, { position: pos })}
        />
      ))}

      {/* quick button to add root node when empty */}
      {nodes.length === 0 && (
        <div style={{ padding: 12 }}>
          <button onClick={() => addNode({ text: "Root", parentId: null, position: { x: 380, y: 220 } })}>
            Create root node
          </button>
        </div>
      )}
    </div>
  )
}
