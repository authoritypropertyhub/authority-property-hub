export const PROPERTY_TYPES = {
  PLOT: "Plot",
  FLAT: "Flat",
  COMMERCIAL: "Commercial",
  INDUSTRIAL: "Industrial",
  INSTITUTIONAL: "Institutional",
} as const;

export type PropertyType =
  (typeof PROPERTY_TYPES)[keyof typeof PROPERTY_TYPES];