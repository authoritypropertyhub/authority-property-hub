import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";

export const authorityRegistry = {
  "uttar-pradesh": uttarPradeshAuthorities,

  // Future States
  // "delhi": delhiAuthorities,
  // "haryana": haryanaAuthorities,
  // "maharashtra": maharashtraAuthorities,
} as const;

export const authorityStates = Object.keys(authorityRegistry);

export function getAuthoritiesByState(stateSlug: string) {
  return authorityRegistry[
    stateSlug as keyof typeof authorityRegistry
  ] || [];
}

export function getAllAuthorities() {
  return Object.values(authorityRegistry).flat();
}