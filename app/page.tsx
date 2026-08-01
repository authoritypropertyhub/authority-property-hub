import Link from "next/link";
import SchemePopUp from "@/components/SchemePopUp";
import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import Stats from "@/components/Stats";
import FeaturedAuthorities from "@/components/FeaturedAuthorities";
import LatestSchemes from "@/components/LatestSchemes";

import { states } from "@/data/states";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">
      <Hero />

      <SearchBar />

      <Stats />

      {/* State Wise Section with Blinking Live Indicator */}
      <section id="states" className="py-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          🗺 Browse By State
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {states.map((state) => (
            <Link key={state.id} href={`/state/${state.slug}`}>
              <div className="relative bg-white rounded-2xl border border-gray-200 shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition cursor-pointer overflow-hidden">
                
                {/* Active scheme waale states ke liye Blinking Tag (Jaise Uttar Pradesh) */}
                {state.slug === "uttar-pradesh" && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-red-50 border border-red-200 text-red-600 text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    LIVE SCHEME
                  </div>
                )}

                <h3 className="text-2xl font-bold text-gray-900 pr-16">
                  {state.name}
                </h3>

                <p className="text-gray-600 mt-3 text-sm font-medium">
                  View Authorities →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <FeaturedAuthorities />

      <LatestSchemes />

      <section className="py-14">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-10 text-center text-white">
          <h2 className="text-4xl font-bold">
            🇮🇳 India's Largest Government Property Portal
          </h2>

          <p className="mt-5 text-lg max-w-3xl mx-auto text-blue-100">
            Discover Residential Plot Schemes, Flats, Commercial,
            Industrial & Institutional Properties from Development
            Authorities across India.
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href="/state/uttar-pradesh"
              className="bg-white text-blue-700 font-bold px-8 py-4 rounded-xl hover:bg-gray-100 transition"
            >
              Explore Now →
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom Right Floating Widget */}
      <SchemePopUp />
    </main>
  );
}