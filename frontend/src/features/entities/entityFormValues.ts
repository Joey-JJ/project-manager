export interface EntityFormValues {
  name: string
  /** A value per property ID, as the API writes it. Empty for no value. */
  values: Record<string, string>
}
