import Link from "next/link";
import { getScheme } from "@/lib/data";

type Props = {
  params: Promise<{
    authority: string;
    slug: string;
  }>;
};

export default async function SchemePage({ params }: Props) {
  const { authority, slug } = await params;

  const scheme = getScheme(authority, slug);

  if (!scheme) {
    return (
      <main className="max-w-5xl mx-auto py-10 px-6">
        <h1 className="text-4xl font-bold text-red-600">
          Scheme Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto py-10 px-6">

      <div className="bg-white rounded-2xl border shadow-lg p-8">

        <div className="flex justify-between items-start gap-6">

          <div>

            <h1 className="text-4xl font-bold text-gray-900">
              🏡 {scheme.title}
            </h1>

            <p className="text-gray-600 mt-4">
              {scheme.description}
            </p>

          </div>

          <span
            className={`px-4 py-2 rounded-full font-semibold ${
              scheme.status === "Open"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {scheme.status}
          </span>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="space-y-3 text-gray-800">

            <p>
              <strong>Authority:</strong> {scheme.authority}
            </p>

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

          </div>
                    <div className="bg-gray-50 rounded-xl border p-6">

            <h2 className="text-2xl font-bold text-gray-900 mb-5">
              📅 Important Dates
            </h2>

            <div className="space-y-3">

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

          </div>

        </div>

      </div>

      <div className="bg-white rounded-2xl border shadow-lg p-8 mt-8">

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          📐 Available Plot Sizes
        </h2>

        <div className="flex flex-wrap gap-3">

          {scheme.plotSizes.map((size) => (

            <span
              key={size}
              className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-medium"
            >
              {size}
            </span>

          ))}

        </div>

      </div>

      <div className="bg-white rounded-2xl border shadow-lg p-8 mt-8">

        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          📄 Official Documents
        </h2>

        <div className="flex flex-wrap gap-4">

          <a
            href={scheme.brochure}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-xl transition"
          >
            📄 Official Brochure
          </a>

          <a
            href={scheme.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl transition"
          >
            🚀 Apply on Official Website
          </a>
                    <Link
            href={`/authority/${authority}`}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
          >
            🏛 View Authority
          </Link>

        </div>

      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mt-8">

        <h2 className="text-2xl font-bold text-blue-900 mb-4">
          ✅ Official Information
        </h2>

        <ul className="space-y-3 text-blue-900">

          <li>
            ✔ This information is collected from the official government authority.
          </li>

          <li>
            ✔ Always verify the latest notification before applying.
          </li>

          <li>
            ✔ Applications should only be submitted through the official authority website.
          </li>

          <li>
            ✔ Authority Property Hub never charges any application fee or brokerage.
          </li>

        </ul>

      </div>

    </main>
  );
}