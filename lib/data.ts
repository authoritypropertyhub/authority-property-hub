import { states } from "@/data/states";
import {
  authorityRegistry,
  schemeRegistry,
} from "@/data/registry";

/* ===========================
   STATES
=========================== */

export function getStates() {
  return states;
}

/* ===========================
   AUTHORITIES
=========================== */

export function getAuthorities(stateSlug: string) {
  return (
    authorityRegistry[
      stateSlug as keyof typeof authorityRegistry
    ] || []
  );
}

export function getAuthority(authorityCode: string) {
  const allAuthorities = Object.values(
    authorityRegistry
  ).flat();

  return allAuthorities.find(
    (authority) => authority.code === authorityCode
  );
}

/* ===========================
   SCHEMES
=========================== */

export function getSchemes(authorityCode: string) {
  return (
    schemeRegistry[
      authorityCode as keyof typeof schemeRegistry
    ] || []
  );
}

export function getScheme(
  authorityCode: string,
  schemeSlug: string
) {
  return getSchemes(authorityCode).find(
    (scheme) => scheme.slug === schemeSlug
  );
}