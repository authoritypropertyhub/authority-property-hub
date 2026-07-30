"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { allSchemes } from "@/data/all-schemes";
import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";

import SearchSuggestions from "@/components/SearchSuggestions";

type Suggestion = {
  title: string;
  url: string;
  type: "authority" | "scheme";
};

export default function SearchBar() {
  const router = useRouter();

  const [search, setSearch] = useState("");

  const suggestions = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return [];

    const authorityResults: Suggestion[] =
      uttarPradeshAuthorities
        .filter(
          (item) =>
            item.shortName.toLowerCase().includes(keyword) ||
            item.name.toLowerCase().includes(keyword)
        )
        .map((item) => ({
          title: item.shortName,
          url: `/authority/${item.code}`,
          type: "authority",
        }));

    const schemeResults: Suggestion[] =
      allSchemes
        .filter(
          (item) =>
            item.title.toLowerCase().includes(keyword) ||
            item.category.toLowerCase().includes(keyword)
        )
        .map((item) => ({
          title: item.title,
          url: `/scheme/${item.slug}`,
          type: "scheme",
        }));

    return [...authorityResults, ...schemeResults].slice(0, 8);
  }, [search]);

  const handleSearch = () => {
    if (suggestions.length > 0) {
      router.push(suggestions[0].url);
      return;
    }

    alert("No Result Found");
  };

  return (
    <div className="flex justify-center mt-10">

      <div className="relative w-full max-w-3xl">

        <div className="flex overflow-hidden rounded-2xl border border-gray-300 bg-white shadow-xl">

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
            placeholder="Search Authority, Scheme or Category..."
            className="flex-1 px-6 py-5 text-lg text-gray-900 outline-none"
          />
                    <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 text-lg font-semibold transition"
          >
            Search
          </button>

        </div>

        <SearchSuggestions
          items={suggestions}
          visible={search.trim().length > 0}
        />

      </div>

    </div>
      );
}