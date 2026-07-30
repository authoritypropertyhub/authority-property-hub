export default function Hero() {
  return (
    <section className="text-center py-16">

      <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
        🏡 India's Property Hub
      </h1>

      <p className="mt-6 text-xl text-gray-600 max-w-4xl mx-auto leading-8">
        India's Largest Portal for Government Housing Schemes,
        Residential Plots, Flats, Commercial, Industrial &
        Institutional Properties.
      </p>

      <div className="mt-10">

        <a
          href="#states"
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition"
        >
          Browse Properties
        </a>

      </div>

    </section>
  );
}