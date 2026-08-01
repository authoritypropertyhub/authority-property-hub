import type { Authority } from "@/types/authority";

type Props = {
  authority: Authority;
};

export default function AuthorityInfo({ authority }: Props) {
  return (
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
          <strong>📍 Office Address:</strong>
          <br />
          {authority.officeAddress || "Not Available"}
        </p>
      </div>
    </div>
  );
}