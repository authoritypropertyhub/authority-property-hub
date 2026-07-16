import Link from "next/link";

type Props = {
  name: string;
  slug: string;
};

export default function StateCard({ name, slug }: Props) {
  return (
    <Link href={`/state/${slug}`}>
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl cursor-pointer transition">
        <h3 className="text-xl font-bold">
          📍 {name}
        </h3>

        <p className="text-gray-500 mt-2">
          Click to View Authorities
        </p>
      </div>
    </Link>
  );
}