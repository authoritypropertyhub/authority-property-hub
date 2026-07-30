import Link from "next/link";

type Suggestion = {
  title: string;
  url: string;
  type: "authority" | "scheme";
};

type Props = {
  items: Suggestion[];
  visible: boolean;
};

export default function SearchSuggestions({
  items,
  visible,
}: Props) {
  if (!visible || items.length === 0) {
    return null;
  }

  return (
    <div className="absolute left-0 right-0 top-full mt-2 bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden z-50">

      {items.map((item) => (

        <Link
          key={item.url}
          href={item.url}
        >

          <div className="px-5 py-4 hover:bg-blue-50 transition cursor-pointer border-b border-gray-100 last:border-b-0">

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-semibold text-gray-900">
                  {item.title}
                </h3>
                                <p className="text-sm text-gray-500 mt-1">
                  {item.type === "authority"
                    ? "🏛 Authority"
                    : "📄 Scheme"}
                </p>

              </div>

              <div className="text-blue-600 font-medium">
                →
              </div>

            </div>

          </div>

        </Link>

      ))}

    </div>
  );
}