import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid md:grid-cols-4 gap-10">

          <div>

            <h2 className="text-2xl font-bold">
              🏡 India's Property Hub
            </h2>

            <p className="text-gray-400 mt-4 leading-7">
              India's trusted platform for Government Housing Schemes,
              Residential Plots, Flats, Commercial, Industrial and
              Institutional Properties.
            </p>

          </div>

          <div>

            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  States
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Authorities
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Schemes
                </Link>
              </li>

            </ul>

          </div>

          <div>

            <h3 className="text-lg font-semibold mb-4">
              Legal
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <Link href="/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link href="/" className="hover:text-white">
                  Disclaimer
                </Link>
              </li>

            </ul>

          </div>

          <div>

            <h3 className="text-lg font-semibold mb-4">
              Contact
            </h3>

            <p className="text-gray-400">
              support@indiaspropertyhub.com
            </p>

            <p className="text-gray-400 mt-3">
              India
            </p>

          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">

          © {new Date().getFullYear()} India's Property Hub.
          All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}