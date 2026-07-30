export const CATEGORIES = {
  RESIDENTIAL_PLOT: "Residential Plot",
  COMMERCIAL_PLOT: "Commercial Plot",
  INDUSTRIAL_PLOT: "Industrial Plot",
  INSTITUTIONAL_PLOT: "Institutional Plot",
  FLATS: "Flats",
  E_AUCTION: "E-Auction",
  E_TENDER: "E-Tender",
} as const;

export type Category =
  (typeof CATEGORIES)[keyof typeof CATEGORIES];