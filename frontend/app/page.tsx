
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-2xl font-bold text-blue-900">
            Labadab
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/" className="text-blue-800">Home</Link>
            <Link href="/services" className="hover:text-blue-700">Services</Link>
            <Link href="/locations" className="hover:text-blue-700">Locations</Link>
            <Link href="/login" className="rounded-md bg-blue-900 px-5 py-2 text-white transition hover:bg-blue-800">
              Login
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="relative flex min-h-[420px] items-center overflow-hidden rounded-2xl">
          <Image
            src="/images/hero-laundry.avif"
            alt="Labadab laundry services"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/45" />

          <div className="relative z-10 max-w-2xl px-8 py-16 text-white md:px-14">
            <p className="mb-3 font-semibold uppercase tracking-widest">
              Welcome to Labadab
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Fresh Clothes, Fresh Start.
            </h1>
            <p className="mt-5 max-w-lg leading-7 text-gray-100">
              Explore our available laundry services and find a
              convenient branch location for your laundry needs.
            </p>
            <Link
              href="/services"
              className="mt-8 inline-block rounded-md bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-gray-100"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Labadab */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-2 font-semibold uppercase tracking-widest text-blue-700">
            About Us
          </p>
          <h2 className="mb-5 text-3xl font-bold md:text-4xl">
            About Labadab
          </h2>
          <p className="leading-8 text-gray-600">
            Welcome to Labadab. Explore our available laundry
            services and branch locations. Browse our website
            to learn more about what we offer.
          </p>
          <Link
            href="/locations"
            className="mt-6 inline-block font-semibold text-blue-900 underline underline-offset-4"
          >
            View Our Locations
          </Link>
        </div>

        <div className="relative h-72 overflow-hidden rounded-2xl md:h-96">
          <Image
            src="/images/about-laundry.jpg"
            alt="Laundry at Labadab"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Explore */}
      <section className="bg-gray-50 px-6 py-16">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="text-3xl font-bold">Explore Labadab</h2>
          <p className="mt-3 text-gray-600">
            Learn more about our services and branch locations.
          </p>

          <div className="mt-9 grid gap-5 sm:grid-cols-3">
            <Link
              href="/services"
              className="rounded-xl border border-gray-200 bg-white px-6 py-8 font-semibold transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xl">Our Services</span>
              <p className="mt-2 text-sm font-normal text-gray-500">
                Explore available laundry services.
              </p>
            </Link>

            <Link
              href="/locations"
              className="rounded-xl border border-gray-200 bg-white px-6 py-8 font-semibold transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xl">Our Locations</span>
              <p className="mt-2 text-sm font-normal text-gray-500">
                Find our available branches.
              </p>
            </Link>

            <Link
              href="/login"
              className="rounded-xl border border-gray-200 bg-white px-6 py-8 font-semibold transition hover:-translate-y-1 hover:shadow-md"
            >
              <span className="text-xl">Customer Login</span>
              <p className="mt-2 text-sm font-normal text-gray-500">
                Log in to select your preferred services.
              </p>
            </Link>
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