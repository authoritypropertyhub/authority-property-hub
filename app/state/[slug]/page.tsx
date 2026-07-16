import Link from "next/link";
import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function StatePage({ params }: Props) {
  const { slug } = await params;

  return (
    <main className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold mb-8">
        {slug.replace(/-/g, " ").toUpperCase()}
      </h1>

      <h2 className="text-2xl font-semibold mb-6">
        Development Authorities
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {uttarPradeshAuthorities.map((authority) => (
          <Link
            key={authority.id}
            href={`/authority/${authority.code}`}
          >
            <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition cursor-pointer">
              <h3 className="text-xl font-bold">
                🏛 {authority.shortName}
              </h3>

              <p className="text-gray-600 mt-2">
                {authority.name}
              </p>

              <p className="mt-3 text-green-600">
                {authority.status}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}