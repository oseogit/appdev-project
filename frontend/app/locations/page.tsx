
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

      <section className="mx-auto max-w-6xl px-6 py-8">
        <h1 className="mb-6 text-2xl font-bold">
          Our Locations
        </h1>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Branch List */}
          <div className="space-y-4">
            {branches.map((branch) => (
              <div
                key={branch.name}
                className="rounded-lg border border-gray-300 p-5"
              >
                <h2 className="font-semibold">
                  {branch.name}
                </h2>

                <p className="mt-2 text-sm text-gray-600">
                  {branch.address}
                </p>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="flex min-h-80 items-center justify-center rounded-lg border border-gray-300 bg-gray-100 text-gray-500">
            Map will be displayed here
          </div>
        </div>
      </section>
    </main>
  );
}
