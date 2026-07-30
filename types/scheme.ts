import type { SchemeStatus } from "@/constants/scheme-status";
import type { PropertyType } from "@/constants/property-types";
import type { Category } from "@/constants/categories";

export type Scheme = {
  id: number;

  slug: string;
authorityCode: string;
  authority: string;

  state: string;

  title: string;

  category: Category;

  propertyType: PropertyType;

  status: SchemeStatus;

  description: string;

  plotSizes: string[];

  price: string;

  location: string;

  launchDate: string;

  lastDate: string;

  drawDate: string;

  brochure: string;

  applyLink: string;

  featured: boolean;

  published: boolean;
};