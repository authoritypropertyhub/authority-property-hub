import Link from "next/link";

import Hero from "@/components/Hero";
import SearchBar from "@/components/SearchBar";
import Stats from "@/components/Stats";
import FeaturedAuthorities from "@/components/FeaturedAuthorities";
import LatestSchemes from "@/components/LatestSchemes";

import { states } from "@/data/states";

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10">

      <Hero />

      <SearchBar />

      <Stats />

      <section id="states" className="py-14">

        <h2 className="text-3xl font-bold text-gray-900 mb-8">
          🗺 Browse By State
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {states.map((state) => (

            <Link
              key={state.id}
              href={`/state/${state.slug}`}
            >

              <div className="bg-white rounded-2xl border border-gray-200 shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition cursor-pointer">

                <h3 className="text-2xl font-bold text-gray-900">
                  {state.name}
                </h3>

                <p className="text-gray-600 mt-3">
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

    </main>
  );
}