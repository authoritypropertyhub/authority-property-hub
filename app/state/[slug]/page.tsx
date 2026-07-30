import Link from "next/link";
import { getAuthorities } from "@/lib/data";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function StatePage({ params }: Props) {
  const { slug } = await params;

  const authorities = getAuthorities(slug);

  return (
    <main className="max-w-7xl mx-auto py-10 px-6">

      <h1 className="text-4xl font-bold mb-8 capitalize">
        {slug.replace(/-/g, " ")}
      </h1>

      <h2 className="text-2xl font-semibold mb-6">
        Development Authorities
      </h2>


      {authorities.length === 0 ? (
        <p className="text-gray-600">
          No authorities available for this state.
        </p>
      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {authorities.map((authority) => (

            <Link
              key={authority.id}
              href={`/authority/${authority.code}`}
            >

              <div className="bg-white text-black rounded-xl shadow-md p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer">

                <h3 className="text-xl font-bold">
                  🏛 {authority.shortName}
                </h3>


                <p className="text-gray-700 mt-2">
                  {authority.name}
                </p>


                <p
                  className={`mt-3 font-semibold ${
                    authority.status === "Live"
                      ? "text-green-600"
                      : authority.status === "Upcoming"
                      ? "text-orange-500"
                      : "text-red-500"
                  }`}
                >
                  {authority.status}
                </p>

              </div>

            </Link>

          ))}

        </div>

      )}

    </main>
  );
}