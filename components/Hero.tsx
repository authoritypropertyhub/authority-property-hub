export default function Hero() {
  return (
    <section className="bg-white py-20 px-6 text-center">
      <h1 className="text-5xl font-bold text-gray-900">
        Authority Property Hub
      </h1>

      <p className="mt-6 text-xl text-gray-600">
        All Government Plot & Housing Schemes in One Place
      </p>

      <div className="mt-10">
        <input
          type="text"
          placeholder="🔍 Search State, Authority or Scheme..."
          className="w-full max-w-2xl p-4 border rounded-xl shadow"
        />
      </div>
    </section>
  );
}