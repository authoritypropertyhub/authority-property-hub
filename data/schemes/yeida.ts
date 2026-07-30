import { Scheme } from "@/types/scheme";
import { SCHEME_STATUS } from "@/constants/scheme-status";
import { PROPERTY_TYPES } from "@/constants/property-types";
import { CATEGORIES } from "@/constants/categories";

export const yeidaSchemes: Scheme[] = [
  {
    id: 1,

    slug: "residential-plot",

    authority: "YEIDA",

    state: "Uttar Pradesh",

    title: "Residential Plot Scheme RPS-09/2026",

    category: CATEGORIES.RESIDENTIAL_PLOT,

    propertyType: PROPERTY_TYPES.PLOT,

    status: SCHEME_STATUS.OPEN,

    description:
      "Residential plot scheme launched by YEIDA for various plot sizes.",

    plotSizes: [
      "120 sqm",
      "162 sqm",
      "200 sqm",
      "300 sqm",
    ],

    price: "₹35,000 / sqm",

    location: "Sector 18, YEIDA",

    launchDate: "01 Aug 2026",

    lastDate: "30 Sep 2026",

    drawDate: "15 Oct 2026",

    brochure: "#",

    applyLink: "#",

    featured: true,

    published: true,
  },

  {
    id: 2,

    slug: "commercial-plot",

    authority: "YEIDA",

    state: "Uttar Pradesh",

    title: "Commercial Plot Scheme CPS-01/2026",

    category: CATEGORIES.COMMERCIAL_PLOT,

    propertyType: PROPERTY_TYPES.COMMERCIAL,

    status: SCHEME_STATUS.UPCOMING,

    description:
      "Commercial plots for retail shops, offices and business spaces.",

    plotSizes: [
      "100 sqm",
      "200 sqm",
      "500 sqm",
    ],

    price: "Coming Soon",

    location: "Sector 22D, YEIDA",

    launchDate: "-",

    lastDate: "-",

    drawDate: "-",

    brochure: "#",

    applyLink: "#",

    featured: true,

    published: true,
  },

  {
    id: 3,

    slug: "industrial-plot",

    authority: "YEIDA",

    state: "Uttar Pradesh",

    title: "Industrial Plot Scheme IPS-2026",

    category: CATEGORIES.INDUSTRIAL_PLOT,

    propertyType: PROPERTY_TYPES.INDUSTRIAL,

    status: SCHEME_STATUS.UPCOMING,

    description:
      "Industrial plots for manufacturing and logistics industries.",

    plotSizes: [
      "450 sqm",
      "1000 sqm",
      "4000 sqm",
    ],

    price: "Coming Soon",

    location: "Sector 28, YEIDA",

    launchDate: "-",

    lastDate: "-",

    drawDate: "-",

    brochure: "#",

    applyLink: "#",

    featured: false,

    published: true,
  },
];