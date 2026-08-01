import { uttarPradeshAuthorities } from "./authorities/uttar-pradesh";

import { yeidaSchemes } from "./schemes/yeida";
import { noidaSchemes } from "./schemes/noida";

export const authorityRegistry = {
  "uttar-pradesh": uttarPradeshAuthorities,
};

export const schemeRegistry = {
  yeida: yeidaSchemes,
  noida: noidaSchemes,
};