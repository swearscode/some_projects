import { useState, useRef, useEffect } from "react"

export default function Node({ node, onAddChild, onEdit, onDelete, onMove }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(node.text || "")
  const [showAddMenu, setShowAddMenu] = useState(false)
  const [dragging, setDragging] = useState(false)
  const posRef = useRef({ x: node.position?.x || 0, y: node.position?.y || 0 })
  const elRef = useRef(null)

  useEffect(() => {
    posRef.current = { x: node.position?.x || 0, y: node.position?.y || 0 }
  }, [node.position])

  function save() {
    setEditing(false)
    if (value !== node.text && onEdit) onEdit(value)
  }

  function handleAdd(orientation) {
    setShowAddMenu(false)
    if (onAddChild) onAddChild("New node", orientation)
  }

  // Drag handlers
  function onMouseDown(e) {
    if (e.button !== 0) return
    e.stopPropagation()
    e.preventDefault()
    setDragging(true)
    const start = { x: e.clientX, y: e.clientY }

    function onMove(e2) {
      const dx = e2.clientX - start.x
      const dy = e2.clientY - start.y
      const nx = posRef.current.x + dx
      const ny = posRef.current.y + dy
      if (elRef.current) {
        elRef.current.style.left = nx + "px"
        elRef.current.style.top = ny + "px"
      }
    }

    function onUp(e3) {
      const dx = e3.clientX - start.x
      const dy = e3.clientY - start.y
      const nx = posRef.current.x + dx
      const ny = posRef.current.y + dy
      setDragging(false)
      posRef.current = { x: nx, y: ny }
      if (onMove) onMove({ x: nx, y: ny })
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }

    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
  }

  const style = {
    left: node.position?.x || 0,
    top: node.position?.y || 0,
    position: "absolute"
  }

  return (
    <div
      className={"node" + (dragging ? " dragging" : "")}
      style={style}
      tabIndex={0}
      ref={elRef}
    >
      {editing ? (
        <div>
          <input value={value} onChange={(e) => setValue(e.target.value)} />
          <div style={{ marginTop: 6 }}>
            <button onClick={save}>Save</button>
            <button onClick={() => setEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <div style={{ flex: 1 }} onMouseDown={onMouseDown}>
            {node.text}
          </div>

          <div className="actions">
            <button onClick={() => setEditing(true)}>Edit</button>

            <div style={{ position: "relative" }} ref={elRef}>
              <button onClick={() => setShowAddMenu(v => !v)}>Add ▾</button>
              {showAddMenu && (
                <div style={{ position: "absolute", right: 0, background: "#111", border: "1px solid #222", padding: 6, borderRadius: 6, marginTop: 6, zIndex: 50 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <button onClick={() => handleAdd("top-down")}>
                      Top - Down
                    </button>
                    <button onClick={() => handleAdd("left-right")}>
                      Left - Right
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => onDelete && onDelete()}>Del</button>
          </div>
        </div>
      )}
    </div>
  )
}
