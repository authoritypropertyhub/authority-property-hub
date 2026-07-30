import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-5">

        <Link href="/">
          <h1 className="text-3xl font-bold cursor-pointer">
  🏡 India's Property Hub
</h1>
        </Link>

        <nav className="flex items-center gap-6">

          <Link href="/" className="hover:underline">
            Home
          </Link>

          <Link href="/state/uttar-pradesh" className="hover:underline">
            States
          </Link>

          <Link href="/authority/yeida" className="hover:underline">
            Authorities
          </Link>

          <Link href="/scheme/residential-plot" className="hover:underline">
            Schemes
          </Link>

        </nav>

      </div>
    </header>
  );
}