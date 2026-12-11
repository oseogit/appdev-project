
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    name: "Wash & Fold",
    image: "/images/wash-service.jpg",
    description: "A convenient laundry washing service for your everyday clothes.",
  },
  {
    name: "Dry Cleaning",
    image: "/images/dry-cleaning.jpg",
    description: "A cleaning option for garments that need special care.",
  },
  {
    name: "Ironing",
    image: "/images/ironing.jpg",
    description: "Keep your clothes neat and wrinkle-free.",
  },
];

export default function ServicesPage() {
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
            <Link href="/services" className="text-blue-800">Services</Link>
            <Link href="/locations" className="hover:text-blue-700">Locations</Link>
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
            What We Offer
          </p>
          <h1 className="text-3xl font-bold md:text-4xl">
            Our Laundry Services
          </h1>
          <p className="mt-4 leading-7 text-gray-600">
            Explore the laundry services available at Labadab
            and choose your preferred services through your
            customer account.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.name}
              className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              <div className="p-6">
                <h2 className="text-xl font-bold">{service.name}</h2>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {service.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Login to Select */}
        <div className="mt-14 rounded-xl bg-blue-900 px-6 py-10 text-center text-white">
          <h2 className="text-2xl font-bold">
            Choose Your Preferred Services
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-7 text-blue-100">
            Log in to your Labadab customer account to view
            available services and save your preferences.
          </p>
          <Link
            href="/login"
            className="mt-6 inline-block rounded-md bg-white px-7 py-3 font-semibold text-blue-900 transition hover:bg-gray-100"
          >
            Login to Select
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 px-6 py-6 text-center text-sm text-gray-500">
        {"©"} 2026 Labadab. All rights reserved.
      </footer>
    </main>
  );
}
