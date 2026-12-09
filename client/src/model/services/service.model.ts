export interface ServiceSummary {
  title: string
  description: string
  /** Detail page; omitted when there is no page for the service yet. */
  to?: string
}
