import { allSchemes } from "@/data/all-schemes";
import { getStates, getAuthorities } from "./data";

export function search(query: string) {
  const keyword = query.trim().toLowerCase();

  const states = getStates().filter((state) =>
    state.name.toLowerCase().includes(keyword)
  );

  const authorities = getStates()
    .flatMap((state) => getAuthorities(state.slug))
    .filter(
      (authority) =>
        authority.name.toLowerCase().includes(keyword) ||
        authority.shortName.toLowerCase().includes(keyword)
    );

  const schemes = allSchemes.filter(
    (scheme) =>
      scheme.title.toLowerCase().includes(keyword) ||
      scheme.category.toLowerCase().includes(keyword) ||
      scheme.authority.toLowerCase().includes(keyword)
  );

  return {
    states,
    authorities,
    schemes,
  };
}