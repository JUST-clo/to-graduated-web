declare module 'pinia-persistedstate-plugin' {
  export function createPersistedState(options?: {
    key?: string
    paths?: string[]
    storage?: Storage
  }): never
}
