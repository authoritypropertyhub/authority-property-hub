import type { Authority } from "@/types/authority";

type Props = {
  authority: Authority;
};

export default function AuthorityHeader({ authority }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">
            🏛 {authority.shortName}
          </h1>

          <p className="text-xl text-gray-600 mt-3">
            {authority.name}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
              📍 {authority.state}
            </span>

            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
              🟢 {authority.status}
            </span>

            <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-medium">
              📅 Established: {authority.establishedYear ?? "N/A"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}