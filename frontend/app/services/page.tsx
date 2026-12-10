
import Link from "next/link";

const services = [
  {
    name: "Wash & fold",
    price: "PHP 0.00 / kg",
  },
  {
    name: "Dry cleaning",
    price: "PHP 0.00 / kg",
  },
  {
    name: "Ironing",
    price: "PHP 0.00 / kg",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <Link href="/" className="text-2xl font-bold">
            Labadab
          </Link>

          <div className="flex items-center gap-6 text-sm font-medium">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/locations">Locations</Link>
            <Link href="/login">Login</Link>
          </div>
        </div>
      </nav>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="mb-6 text-2xl font-bold">
          Available Services
        </h1>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.name}
              className="rounded-lg border border-gray-300 p-3"
            >
              <div className="flex h-40 items-center justify-center rounded-md border border-gray-200 bg-gray-100 text-gray-400">
                Image
              </div>

              <h2 className="mt-3 font-semibold">
                {service.name}
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {service.price}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/login"
            className="inline-block rounded-md bg-gray-800 px-6 py-3 text-white hover:bg-gray-700"
          >
            Login to Select
          </Link>
        </div>
      </section>
    </main>
  );
}
