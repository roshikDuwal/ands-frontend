/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the Express API, without a trailing slash. Empty = same origin. */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
