export interface Scheme {
  id: string;
  title: string;
  schemeCode: string;
  authorityId: string;
  stateSlug: string;
  category: "Residential" | "Commercial" | "Industrial" | "Institutional";
  startDate: string; // Format: YYYY-MM-DD
  endDate: string;   // Format: YYYY-MM-DD
  location: string;
  description: string;
  totalPlots?: number;
  officialApplyUrl: string;
}

// Helper Function: Check if scheme is active based on current date
export const isSchemeActive = (endDateStr: string): boolean => {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Reset time part for accurate date comparison
  const expiryDate = new Date(endDateStr);
  return today <= expiryDate;
};

export const schemes: Scheme[] = [
  {
    id: "rps-09-2026",
    title: "YEIDA Residential Plot Scheme RPS-09/2026",
    schemeCode: "RPS-09/2026",
    authorityId: "yeida",
    stateSlug: "uttar-pradesh",
    category: "Residential",
    startDate: "2026-07-15",
    endDate: "2026-08-25", // Future date = Currently Active
    location: "Sector 18 & 22D, YEIDA",
    description: "Yamuna Expressway Industrial Development Authority invites applications for various sizes of residential plots near Noida International Airport.",
    totalPlots: 450,
    officialApplyUrl: "https://www.yamunaexpresswayauthority.com",
  },
  {
    id: "dda-housing-2025",
    title: "DDA Festival Special Housing Scheme",
    schemeCode: "DDA-2025-F1",
    authorityId: "dda",
    stateSlug: "delhi",
    category: "Residential",
    startDate: "2025-10-01",
    endDate: "2025-11-30", // Past date = Expired (Will not show as Live)
    location: "Dwarka & Narela, Delhi",
    description: "Delhi Development Authority scheme for 1BHK, 2BHK and 3BHK flats.",
    totalPlots: 1200,
    officialApplyUrl: "https://dda.gov.in",
  },
];

// Helper: Check if a State has any live scheme active right now
export const stateHasActiveScheme = (stateSlug: string): boolean => {
  return schemes.some(
    (s) => s.stateSlug === stateSlug && isSchemeActive(s.endDate)
  );
};

// Helper: Check if an Authority has active schemes
export const authorityHasActiveScheme = (authorityId: string): boolean => {
  return schemes.some(
    (s) => s.authorityId === authorityId && isSchemeActive(s.endDate)
  );
};