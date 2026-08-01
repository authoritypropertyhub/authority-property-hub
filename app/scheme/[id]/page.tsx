import Link from "next/link";
import { notFound } from "next/navigation";
import { schemes } from "@/data/schemes";
import LiveBadge from "@/components/LiveBadge";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function SchemeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const scheme = schemes.find((s) => s.id === id);

  if (!scheme) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header Card */}
      <div className="bg-white rounded-2xl border border-gray-300 p-6 shadow-sm">
        <div className="flex justify-between items-start gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏠</span>
              <h1 className="text-2xl font-bold text-gray-900">{scheme.title}</h1>
            </div>
            <p className="text-gray-600 mt-2 text-sm">{scheme.description}</p>
          </div>
          <div>
            <LiveBadge label="Open" />
          </div>
        </div>

        <div className="mt-6 grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
          {/* Key Details */}
          <div className="space-y-2 text-sm text-gray-700">
            <p><strong>Authority:</strong> {scheme.authorityId.toUpperCase()}</p>
            <p><strong>Category:</strong> {scheme.category}</p>
            <p><strong>Property Type:</strong> Plot</p>
            <p><strong>Location:</strong> {scheme.location}</p>
            <p className="text-blue-700 font-bold"><strong>Price:</strong> ₹35,000 / sqm</p>
          </div>

          {/* Important Dates Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <h3 className="font-bold text-gray-900 flex items-center gap-2 border-b border-gray-200 pb-2 mb-3">
              📅 Important Dates
            </h3>
            <div className="space-y-1.5 text-xs text-gray-700">
              <p><strong>Launch Date:</strong> {scheme.startDate}</p>
              <p className="text-red-600 font-semibold"><strong>Last Date:</strong> {scheme.endDate}</p>
              <p><strong>Draw Date:</strong> To be announced</p>
            </div>
          </div>
        </div>
      </div>

      {/* Available Plot Sizes */}
      <div className="bg-white rounded-2xl border border-gray-300 p-6 shadow-sm">
        <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
          📐 Available Plot Sizes
        </h3>
        <div className="flex flex-wrap gap-3">
          {["120 sqm", "162 sqm", "200 sqm", "300 sqm"].map((size) => (
            <span key={size} className="bg-blue-50 text-blue-700 text-xs font-semibold px-4 py-2 rounded-full border border-blue-100">
              {size}
            </span>
          ))}
        </div>
      </div>

      {/* Official Documents & Action Buttons */}
      <div className="bg-white rounded-2xl border border-gray-300 p-6 shadow-sm">
        <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-4">
          📄 Official Documents
        </h3>
        <div className="flex flex-wrap gap-4">
          <button className="bg-slate-800 text-white font-medium px-5 py-2.5 rounded-lg text-sm hover:bg-slate-900 transition flex items-center gap-2">
            📄 Official Brochure
          </button>
          
          <a
            href={scheme.officialApplyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 text-white font-medium px-5 py-2.5 rounded-lg text-sm hover:bg-emerald-700 transition flex items-center gap-2"
          >
            💸 Apply on Official Website
          </a>

          <Link
            href={`/authority/${scheme.authorityId}`}
            className="bg-blue-600 text-white font-medium px-5 py-2.5 rounded-lg text-sm hover:bg-blue-700 transition flex items-center gap-2"
          >
            🏛 View Authority
          </Link>
        </div>
      </div>

      {/* Trust & Official Information Note */}
      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6 text-sky-900 text-xs space-y-2">
        <h4 className="font-bold text-sm text-sky-950 flex items-center gap-2 mb-3">
          ✅ Official Information
        </h4>
        <p>✓ This information is collected from the official government authority.</p>
        <p>✓ Always verify the latest notification before applying.</p>
        <p>✓ Applications should only be submitted through the official authority website.</p>
        <p>✓ Authority Property Hub never charges any application fee or brokerage.</p>
      </div>
    </div>
  );
}