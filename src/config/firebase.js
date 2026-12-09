// Firebase has been removed for local-only usage.
// If any leftover imports reference `auth` or `db`, they will throw an informative error.
export const auth = new Proxy({}, {
  get() { throw new Error('Firebase auth removed. Use local auth (AuthProvider) instead.') }
})

export const db = new Proxy({}, {
  get() { throw new Error('Firebase db removed. Use local storage services instead.') }
})
