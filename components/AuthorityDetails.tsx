type Props = {
  authority: {
    shortName: string;
    name: string;
    website: string;
    status: string;
    categories: string[];
  } | null;
};

export default function AuthorityDetails({ authority }: Props) {
  if (!authority) return null;

  return (
    <div className="mt-12 bg-white rounded-xl shadow-lg p-8">

      <h2 className="text-3xl font-bold">
        🏛 {authority.shortName}
      </h2>

      <p className="text-gray-600 mt-3">
        {authority.name}
      </p>

      <p className="mt-4">
        <strong>Status:</strong> {authority.status}
      </p>

      <a
        href={authority.website}
        target="_blank"
        className="text-blue-600 underline mt-4 block"
      >
        🌐 Official Website
      </a>

      <h3 className="text-2xl font-bold mt-8">
        Available Categories
      </h3>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">

        {authority.categories.map((item) => (
          <div
            key={item}
            className="border rounded-lg p-4 hover:bg-blue-50 cursor-pointer"
          >
            {item}
          </div>
        ))}

      </div>

    </div>
  );
}