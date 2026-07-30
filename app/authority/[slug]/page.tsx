import Link from "next/link";
import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";
import { getSchemes } from "@/lib/data";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function AuthorityPage({ params }: Props) {
  const { slug } = await params;

  const authority = uttarPradeshAuthorities.find(
    (item) => item.code === slug
  );

  if (!authority) {
    return (
      <main className="max-w-7xl mx-auto py-12 px-6">
        <h1 className="text-4xl font-bold text-red-600">
          Authority Not Found
        </h1>
      </main>
    );
  }

  const schemes = getSchemes(authority.code);

  return (
    <main className="max-w-7xl mx-auto px-6 py-10">

      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">

        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">

          <div>

            <h1 className="text-4xl font-extrabold text-gray-900">
              🏛 {authority.shortName}
            </h1>

            <p className="text-xl text-gray-600 mt-3">
              {authority.name}
            </p>

            <div className="flex flex-wrap gap-3 mt-6">

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
                📍 {authority.state}
              </span>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
                🟢 {authority.status}
              </span>

              <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-medium">
                📅 Established: {authority.establishedYear ?? "N/A"}
              </span>

            </div>

          </div>

          <div className="w-full lg:w-[420px] bg-gray-50 rounded-2xl border p-6">

            <h2 className="text-xl font-bold text-gray-900 mb-5">
              Authority Information
            </h2>

            <div className="space-y-4 text-gray-700">

              <p>
                <strong>🌐 Official Website:</strong>
              </p>

              {authority.website ? (
                <a
                  href={authority.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg transition"
                >
                  Visit Official Website
                </a>
              ) : (
                <p>Not Available</p>
              )}

              <p>
                <strong>📞 Phone:</strong>{" "}
                {authority.phone || "Not Available"}
              </p>

              <p>
                <strong>✉️ Email:</strong>{" "}
                {authority.email || "Not Available"}
              </p>

              <p>
                <strong>📍 Office Address:</strong><br />
                {authority.officeAddress || "Not Available"}
              </p>

            </div>

          </div>

        </div>

      </div>

      <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">
        Available Categories
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

        {authority.categories.map((category) => {

          const schemeSlug = category
            .toLowerCase()
            .replace(/\s+/g, "-");

          return (

            <Link
              key={category}
              href={`/scheme/${schemeSlug}`}
            >

              <div className="bg-white rounded-xl border border-gray-200 shadow hover:shadow-xl hover:-translate-y-1 transition p-6 cursor-pointer">

                <h3 className="text-xl font-bold text-gray-900">
                  {category}
                </h3>

                <p className="text-gray-500 mt-2">
                  View Scheme Details →
                </p>

              </div>

            </Link>

          );

        })}

      </div>
            {/* Latest Schemes */}

      {schemes.length > 0 && (

        <>

          <h2 className="text-3xl font-bold text-gray-900 mt-14 mb-6">
            Latest Government Schemes
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

            {schemes.map((scheme) => (

              <div
                key={scheme.id}
                className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition"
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
                    <strong>Category:</strong> {scheme.category}
                  </p>

                  <p>
                    <strong>Property Type:</strong> {scheme.propertyType}
                  </p>

                  <p>
                    <strong>Location:</strong> {scheme.location}
                  </p>

                  <p>
                    <strong>Price:</strong> {scheme.price}
                  </p>

                  <p>
                    <strong>Launch Date:</strong> {scheme.launchDate}
                  </p>

                  <p>
                    <strong>Last Date:</strong> {scheme.lastDate}
                  </p>

                  <p>
                    <strong>Draw Date:</strong> {scheme.drawDate}
                  </p>

                </div>

                <div className="grid grid-cols-3 gap-3 mt-8">

                  <a
                    href={scheme.brochure}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl transition"
                  >
                    📄 Brochure
                  </a>

                  <a
                    href={scheme.applyLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition"
                  >
                    🚀 Apply
                  </a>

                  <Link
                    href={`/scheme/${scheme.slug}`}
                    className="text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl transition"
                  >
                    👁 Details
                  </Link>

                </div>

              </div>

            ))}

          </div>

        </>

      )}
          </main>
  );
}