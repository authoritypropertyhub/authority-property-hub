import Link from "next/link";

type Scheme = {
  id: number;
  slug: string;
  title: string;
  authority: string;
  category: string;
  description: string;
  status: string;
  location: string;
  price: string;
  launchDate: string;
  lastDate: string;
  drawDate: string;
  brochure: string;
  applyLink: string;
};

type Props = {
  scheme: Scheme;
};

export default function SchemeCard({ scheme }: Props) {
  return (
    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">

      <div className="p-6">

        <div className="flex justify-between items-start">

          <h3 className="text-xl font-bold text-gray-900 leading-7">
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

        <p className="text-gray-600 mt-4 leading-7">
          {scheme.description}
        </p>

        <div className="mt-6 space-y-3">

          <p className="text-gray-800">
            🏛 <strong>Authority:</strong> {scheme.authority}
          </p>

          <p className="text-gray-800">
            📂 <strong>Category:</strong> {scheme.category}
          </p>

          <p className="text-gray-800">
            📍 <strong>Location:</strong> {scheme.location}
          </p>

          <p className="text-gray-800">
            💰 <strong>Price:</strong> {scheme.price}
          </p>

          <p className="text-gray-800">
            📅 <strong>Launch:</strong> {scheme.launchDate}
          </p>
                    <p className="text-gray-800">
            ⏳ <strong>Last Date:</strong> {scheme.lastDate}
          </p>

          <p className="text-gray-800">
            🎯 <strong>Draw Date:</strong> {scheme.drawDate}
          </p>

        </div>

        <div className="grid grid-cols-3 gap-3 mt-8">

          <a
            href={scheme.brochure}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-xl text-center font-medium transition"
          >
            📄 Brochure
          </a>

          <a
            href={scheme.applyLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl text-center font-medium transition"
          >
            🚀 Apply
          </a>

          <Link
            href={`/scheme/${scheme.slug}`}
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-center font-medium transition"
          >
            👁 Details
          </Link>

        </div>

      </div>

    </div>
  );
}