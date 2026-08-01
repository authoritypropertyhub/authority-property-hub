import Link from "next/link";
import { getAuthority, getSchemes } from "@/lib/data";
import AuthorityHeader from "@/components/authority/AuthorityHeader";
import AuthorityInfo from "@/components/authority/AuthorityInfo";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function AuthorityPage({ params }: Props) {
  const { slug } = await params;

  const authority = getAuthority(slug);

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

      {/* Header */}
      <div className="grid lg:grid-cols-[1fr_420px] gap-8">
        <AuthorityHeader authority={authority} />
        <AuthorityInfo authority={authority} />
      </div>

      {/* Categories */}
      <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">
        Available Categories
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {authority.categories.map((category) => (
          <div
            key={category}
            className="bg-white rounded-xl border border-gray-200 shadow hover:shadow-xl hover:-translate-y-1 transition p-6"
          >
            <h3 className="text-xl font-bold text-gray-900">
              {category}
            </h3>

            <p className="text-gray-500 mt-2">
              Government Category
            </p>
          </div>
        ))}
      </div>

      {/* Schemes */}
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
                    href={`/scheme/${authority.code}/${scheme.slug}`}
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