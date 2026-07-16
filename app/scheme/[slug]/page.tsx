import { yeidaSchemes } from "@/data/schemes/yeida";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function SchemePage({ params }: Props) {
  const { slug } = await params;

  const scheme = yeidaSchemes.find((item) => item.slug === slug);

  if (!scheme) {
    return (
      <main className="max-w-7xl mx-auto py-10 px-6">
        <h1 className="text-3xl font-bold">
          Scheme Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold">
        📋 {scheme.title}
      </h1>

      <p className="mt-4 text-lg">
        <strong>Status:</strong> {scheme.status}
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href={scheme.brochure}
          target="_blank"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          📄 Download Brochure
        </a>

        <a
          href={scheme.applyLink}
          target="_blank"
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          📝 Apply Now
        </a>
      </div>
    </main>
  );
}