const STORAGE_KEY = "mindmap_storage"

/**
 * Read entire storage object
 */
function readStore() {
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : {}
}

/**
 * Write entire storage object
 */
function writeStore(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

/**
 * Save arbitrary data under a key
 */
export function saveItem(key, value) {
  const store = readStore()
  store[key] = value
  writeStore(store)
}

/**
 * Get item by key
 */
export function getItem(key) {
  const store = readStore()
  return store[key] ?? null
}

/**
 * Remove item
 */
export function removeItem(key) {
  const store = readStore()
  delete store[key]
  writeStore(store)
}

/**
 * Clear all stored app data
 */
export function clearStorage() {
  localStorage.removeItem(STORAGE_KEY)
}
