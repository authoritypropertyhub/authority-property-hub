export default function Stats() {
  const stats = [
    {
      title: "States & UTs",
      value: "36+",
      icon: "🇮🇳",
    },
    {
      title: "Authorities",
      value: "500+",
      icon: "🏛",
    },
    {
      title: "Schemes",
      value: "2,000+",
      icon: "📄",
    },
    {
      title: "Properties",
      value: "1 Lakh+",
      icon: "🏠",
    },
  ];

  return (
    <section className="py-12">

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

        {stats.map((item) => (

          <div
            key={item.title}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 text-center hover:-translate-y-1 hover:shadow-2xl transition"
          >

            <div className="text-5xl">
              {item.icon}
            </div>

            <h2 className="text-4xl font-extrabold text-blue-600 mt-4">
              {item.value}
            </h2>

            <p className="text-gray-600 mt-2">
              {item.title}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}