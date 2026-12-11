
import Image from "next/image";
import Link from "next/link";

const branches = [
  {
    name: "Labadab - Main Branch",
    address: "Branch address to be confirmed",
  },
  {
    name: "Labadab - Branch 2",
    address: "Branch address to be confirmed",
  },
];

export default function LocationsPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-blue-900">
            Labadab
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-blue-700">Home</Link>
            <Link href="/services" className="hover:text-blue-700">Services</Link>
            <Link href="/locations" className="text-blue-800">Locations</Link>
            <Link
              href="/login"
              className="rounded-md bg-blue-900 px-5 py-2 text-white transition hover:bg-blue-800"
            >
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Page Heading */}
      <section className="bg-gray-50 px-6 py-14 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="mb-3 font-semibold uppercase tracking-widest text-blue-700">
            Find Us
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            Our Locations
          </h1>
          <p className="mt-4 leading-7 text-gray-600">
            Explore our available Labadab branch locations.
          </p>
        </div>
      </section>

      {/* Locations Content */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid items-start gap-8 md:grid-cols-2">
          {/* Branch List */}
          <div>
            <h2 className="mb-6 text-2xl font-bold">
              Available Branches
            </h2>

            <div className="space-y-5">
              {branches.map((branch, index) => (
                <article
                  key={branch.name}
                  className="rounded-xl border border-gray-200 p-6 shadow-sm transition hover:shadow-md"
                >
                  <p className="mb-2 text-sm font-semibold text-blue-700">
                    BRANCH {index + 1}
                  </p>
                  <h3 className="text-lg font-bold">
                    {branch.name}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">
                    {branch.address}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Location Image */}
          <div>
            <h2 className="mb-6 text-2xl font-bold">
              Find Labadab
            </h2>

            <div className="relative h-72 overflow-hidden rounded-xl shadow-sm md:h-96">
              <Image
                src="/images/location.jpg"
                alt="Labadab location"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <p className="mt-4 text-sm leading-6 text-gray-500">
              Contact or visit our branches for more information
              about available laundry services.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 py-6 text-center text-sm text-gray-500">
        {"©"} 2026 Labadab. All rights reserved.
      </footer>
    </main>
  );
}
