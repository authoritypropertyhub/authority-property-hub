export const SCHEME_STATUS = {
  OPEN: "Open",
  UPCOMING: "Upcoming",
  CLOSED: "Closed",
} as const;

export type SchemeStatus =
  (typeof SCHEME_STATUS)[keyof typeof SCHEME_STATUS];