import Link from "next/link";
import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";

export default function FeaturedAuthorities() {
  return (
    <section className="py-14">

      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        ⭐ Featured Authorities
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {uttarPradeshAuthorities.slice(0, 6).map((authority) => (

          <Link
            key={authority.id}
            href={`/authority/${authority.code}`}
          >

            <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition cursor-pointer">

              <div className="text-4xl">
                🏛
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mt-4">
                {authority.shortName}
              </h3>

              <p className="text-gray-600 mt-2">
                {authority.name}
              </p>

              <span className="inline-block mt-4 px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
                {authority.status}
              </span>

            </div>

          </Link>

        ))}

      </div>

    </section>
  );
}