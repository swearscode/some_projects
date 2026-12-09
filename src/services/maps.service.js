const STORAGE_KEY = "mindmap_maps"

/**
 * Read all maps
 */
function readMaps() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : []
}

/**
 * Write all maps
 */
function writeMaps(maps) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(maps))
}

/**
 * Create a new map
 */
export function createMap({ title }) {
  const maps = readMaps()

  const map = {
    id: crypto.randomUUID(),
    title,
    createdAt: Date.now()
  }

  maps.push(map)
  writeMaps(maps)

  return map
}

/**
 * Get all maps
 */
export function getMaps() {
  return readMaps()
}

/**
 * Get map by id
 */
export function getMapById(mapId) {
  return readMaps().find(m => m.id === mapId) || null
}

/**
 * Delete map
 * (nodes cleanup handled separately)
 */
export function deleteMap(mapId) {
  const maps = readMaps().filter(m => m.id !== mapId)
  writeMaps(maps)
}
