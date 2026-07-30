import { states } from "@/data/states";
import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";
import { yeidaSchemes } from "@/data/schemes/yeida";

/* ===========================
   MASTER DATA REGISTRY
=========================== */

const authorities = {
  "uttar-pradesh": uttarPradeshAuthorities,
};

const schemes = {
  yeida: yeidaSchemes,
};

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
    authorities[stateSlug as keyof typeof authorities] || []
  );
}

export function getAuthority(authorityCode: string) {
  const allAuthorities = Object.values(authorities).flat();

  return allAuthorities.find(
    (authority) => authority.code === authorityCode
  );
}

/* ===========================
   SCHEMES
=========================== */

export function getSchemes(authorityCode: string) {
  return (
    schemes[authorityCode as keyof typeof schemes] || []
  );
}

export function getScheme(
  authorityCode: string,
  schemeSlug: string
) {
  const authoritySchemes = getSchemes(authorityCode);

  return authoritySchemes.find(
    (scheme) => scheme.slug === schemeSlug
  );
}