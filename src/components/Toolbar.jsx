export default function Toolbar({
  onAdd,
  onDelete,
  onCollapseAll
}) {
  return (
    <div className="toolbar">
      <button onClick={onAdd}>Add</button>
      <button onClick={onDelete}>Delete</button>
      <button onClick={onCollapseAll}>Collapse</button>
    </div>
  )
}
