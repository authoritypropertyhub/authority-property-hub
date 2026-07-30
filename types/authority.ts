export type Authority = {
  id: number;

  code: string;

  shortName: string;

  name: string;

  state: string;

  website: string;

  status: "Live" | "Upcoming" | "No Scheme";

  establishedYear: number | null;

  officeAddress: string;

  phone: string;

  email: string;

  logo: string;

  banner: string;

  categories: string[];
};