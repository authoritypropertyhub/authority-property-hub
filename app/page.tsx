export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-700 text-white py-6 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold">
            Authority Property Hub
          </h1>

          <button className="bg-white text-blue-700 px-5 py-2 rounded-lg font-semibold hover:bg-gray-100">
            Login
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="text-center py-16 px-6">
        <h2 className="text-5xl font-bold text-gray-900">
          All Government Plot & Housing Schemes
        </h2>

        <p className="text-gray-600 text-xl mt-5">
          Search Development Authorities, Housing Boards & Industrial Authorities across India
        </p>

        <input
          type="text"
          placeholder="🔍 Search Authority or Scheme..."
          className="mt-8 w-full max-w-2xl p-4 rounded-xl border text-lg shadow"
        />
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-6">

        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h3 className="text-2xl font-bold">🏛</h3>
          <h2 className="text-xl font-semibold mt-3">
            Development Authorities
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h3 className="text-2xl font-bold">🏠</h3>
          <h2 className="text-xl font-semibold mt-3">
            Housing Boards
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow p-8 text-center">
          <h3 className="text-2xl font-bold">🏭</h3>
          <h2 className="text-xl font-semibold mt-3">
            Industrial Authorities
          </h2>
        </div>

      </section>

      {/* Live Schemes */}
      <section className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold mb-8">
          🔥 Live Schemes
        </h2>

        {[
          "YEIDA Residential Plot Scheme",
          "DDA Housing Scheme",
          "GDA Housing Scheme",
          "LDA Residential Plot Scheme"
        ].map((scheme) => (
          <div
            key={scheme}
            className="bg-white rounded-xl shadow p-5 mb-4 hover:shadow-xl transition"
          >
            {scheme}
          </div>
        ))}

      </section>
    </main>
  );
}