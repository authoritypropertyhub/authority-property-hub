import Link from "next/link";
import { uttarPradeshAuthorities } from "@/data/authorities/uttar-pradesh";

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
    return <h1>Authority Not Found</h1>;
  }

  return (
    <main className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold">🏛 {authority.shortName}</h1>

      <p className="mt-3 text-xl">{authority.name}</p>

      <p className="mt-4">
        <strong>Status:</strong> {authority.status}
      </p>

      <a
        href={authority.website}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 underline block mt-4"
      >
        🌐 Official Website
      </a>

      <h2 className="text-2xl font-bold mt-10 mb-4">
        Available Categories
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {authority.categories.map((category) => {
          const slug = category.toLowerCase().replace(/\s+/g, "-");

          return (
            <Link key={category} href={`/scheme/${slug}`}>
              <div className="border rounded-lg p-4 cursor-pointer hover:bg-blue-50 hover:shadow-lg transition">
                {category}
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}