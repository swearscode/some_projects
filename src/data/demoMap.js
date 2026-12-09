// Simple demo map + nodes for local testing and practice
export const demoMap = {
  id: "demo-map-1",
  title: "Demo Mindmap",
  ownerId: "demo",
  createdAt: Date.now()
}

export const demoNodes = [
  {
    id: "n1",
    text: "Root",
    parentId: null,
    mapId: "demo-map-1",
    ownerId: "demo",
    position: { x: 380, y: 220 },
    createdAt: Date.now()
  },
  {
    id: "n2",
    text: "Idea A",
    parentId: "n1",
    mapId: "demo-map-1",
    ownerId: "demo",
    position: { x: 180, y: 120 },
    createdAt: Date.now()
  },
  {
    id: "n3",
    text: "Idea B",
    parentId: "n1",
    mapId: "demo-map-1",
    ownerId: "demo",
    position: { x: 580, y: 120 },
    createdAt: Date.now()
  },
  {
    id: "n4",
    text: "Sub A1",
    parentId: "n2",
    mapId: "demo-map-1",
    ownerId: "demo",
    position: { x: 100, y: 60 },
    createdAt: Date.now()
  },
  {
    id: "n5",
    text: "Sub B1",
    parentId: "n3",
    mapId: "demo-map-1",
    ownerId: "demo",
    position: { x: 700, y: 60 },
    createdAt: Date.now()
  }
]

export default function getDemoData() {
  return { map: demoMap, nodes: demoNodes }
}
