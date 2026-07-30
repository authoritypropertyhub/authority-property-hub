import Link from "next/link";
import { yeidaSchemes } from "@/data/schemes/yeida";

export default function LatestSchemes() {
  return (
    <section className="py-14">

      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        📄 Latest Schemes
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {yeidaSchemes.map((scheme) => (

          <div
            key={scheme.id}
            className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:-translate-y-1 hover:shadow-2xl transition"
          >

            <div className="flex justify-between items-start">

              <h3 className="text-xl font-bold text-gray-900">
                {scheme.title}
              </h3>

              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  scheme.status === "Open"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {scheme.status}
              </span>

            </div>

            <p className="text-gray-600 mt-4">
              {scheme.description}
            </p>

            <div className="mt-5 space-y-2 text-gray-800">

              <p>
                <strong>Authority:</strong> {scheme.authority}
              </p>

              <p>
                <strong>Category:</strong> {scheme.category}
              </p>

              <p>
                <strong>Location:</strong> {scheme.location}
              </p>

              <p>
                <strong>Price:</strong> {scheme.price}
              </p>

            </div>

            <div className="grid grid-cols-3 gap-3 mt-8">

              <a
                href={scheme.brochure}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl text-center transition"
              >
                📄 Brochure
              </a>

              <a
                href={scheme.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-center transition"
              >
                🚀 Apply
              </a>

              <Link
                href={`/scheme/${scheme.slug}`}
                className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-center transition"
              >
                👁 Details
              </Link>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}