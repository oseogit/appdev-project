
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            Labadab
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="hover:text-gray-500">
              Home
            </Link>
            <Link href="/services" className="hover:text-gray-500">
              Services
            </Link>
            <Link href="/locations" className="hover:text-gray-500">
              Locations
            </Link>
            <Link href="/login" className="hover:text-gray-500">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="mx-auto max-w-6xl px-6 pt-8">
        <div className="flex min-h-64 items-center justify-center rounded-lg border border-gray-300 bg-gray-100 px-6 text-center">
          <h1 className="text-3xl font-bold text-gray-700 md:text-4xl">
            Welcome to Labadab!
          </h1>
        </div>
      </section>

      {/* About Labadab */}
      <section className="mx-auto max-w-6xl px-6 py-10">
        <h2 className="mb-4 text-2xl font-bold">
          About Labadab
        </h2>

        <p className="max-w-4xl leading-7 text-gray-600">
          Welcome to Labadab. Explore our available laundry
          services and branch locations. Browse our website
          to learn more about what we offer.
        </p>

        {/* Main Navigation Buttons */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link
            href="/services"
            className="rounded-md border border-gray-300 px-6 py-4 text-center font-semibold transition hover:bg-gray-100"
          >
            Services
          </Link>

          <Link
            href="/locations"
            className="rounded-md border border-gray-300 px-6 py-4 text-center font-semibold transition hover:bg-gray-100"
          >
            Locations
          </Link>

          <Link
            href="/login"
            className="rounded-md border border-gray-300 px-6 py-4 text-center font-semibold transition hover:bg-gray-100"
          >
            Login
          </Link>
        </div>
      </section>
    </main>
  );
}
