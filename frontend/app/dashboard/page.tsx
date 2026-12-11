
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Service = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  unit: string;
};

export default function Dashboard() {
  const router = useRouter();

  const [services, setServices] = useState<Service[]>([]);
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/services`,
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (response.status === 401) {
          localStorage.removeItem("authToken");
          localStorage.removeItem("user");
          router.push("/login");
          return;
        }

        if (!response.ok) {
          throw new Error("Failed to load services.");
        }

        const data = await response.json();
        setServices(data);
      } catch {
        setMessage("Unable to load services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [router]);

  const handleSelection = (id: number) => {
    setSelectedServices((current) =>
      current.includes(id)
        ? current.filter((serviceId) => serviceId !== id)
        : [...current, id]
    );
  };

  const handleSave = async () => {
    if (selectedServices.length === 0) {
      alert("Please select at least one service.");
      return;
    }

    const token = localStorage.getItem("authToken");

    if (!token) {
      router.push("/login");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/service-preferences`,
        {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            service_ids: selectedServices,
          }),
        }
      );

      if (response.status === 401) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        router.push("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save services.");
      }

      router.push("/selected-services");
    } catch (error) {
      alert(
        error instanceof Error
          ? error.message
          : "Unable to save selected services."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("authToken");

    try {
      if (token) {
        await fetch(`${process.env.NEXT_PUBLIC_API_URL}/logout`, {
          method: "POST",
          headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } finally {
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      router.push("/login");
    }
  };

  return (
    <main className="min-h-screen bg-[#f7f8fa]">
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 sm:py-5">
          <a href="/" className="text-2xl font-extrabold tracking-tight text-[#173f35]">
            Labadab<span className="text-[#e6a84b]">.</span>
          </a>

          <Button
            variant="outline"
            onClick={handleLogout}
            className="rounded-full border-gray-300 px-5 text-gray-700 hover:bg-gray-100"
          >
            Logout
          </Button>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="mb-8 rounded-3xl bg-[#173f35] px-5 py-7 text-white shadow-sm sm:mb-10 sm:px-8 sm:py-10 md:px-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#e6c58c]">
            Customer Dashboard
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            Welcome to Labadab!
          </h1>

          <p className="mt-3 max-w-xl leading-relaxed text-gray-200">
            Choose the laundry services that suit your needs and save your
            preferred selections.
          </p>
        </section>

        <section>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[#b17b35]">
                Our Services
              </p>
              <h2 className="mt-1 text-2xl font-bold text-gray-900">
                Available Services
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Select one or more services you prefer.
              </p>
            </div>

            {!loading && !message && services.length > 0 && (
              <p className="text-sm font-medium text-gray-500">
                {selectedServices.length} selected
              </p>
            )}
          </div>

          {loading ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500">
              Loading services...
            </div>
          ) : message ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-red-600">
              {message}
            </div>
          ) : services.length === 0 ? (
            <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center text-gray-500">
              No available services at the moment.
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => {
                const isSelected = selectedServices.includes(service.id);

                return (
                  <Card
                    key={service.id}
                    onClick={() => handleSelection(service.id)}
                    className={`cursor-pointer rounded-2xl border bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md ${
                      isSelected
                        ? "border-[#173f35] ring-2 ring-[#173f35]/15"
                        : "border-gray-200"
                    }`}
                  >
                    <CardHeader className="pb-3">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="rounded-full bg-[#f1f5f2] px-3 py-1 text-xs font-semibold text-[#173f35]">
                          Laundry Service
                        </span>

                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => handleSelection(service.id)}
                          onClick={(event) => event.stopPropagation()}
                          aria-label={`Select ${service.name}`}
                          className="h-5 w-5 cursor-pointer accent-[#173f35]"
                        />
                      </div>

                      <CardTitle className="text-xl font-bold text-gray-900">
                        {service.name}
                      </CardTitle>

                      <CardDescription className="min-h-10 leading-relaxed text-gray-500">
                        {service.description || "No description available."}
                      </CardDescription>
                    </CardHeader>

                    <CardContent>
                      <div className="border-t border-gray-100 pt-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                          Service Price
                        </p>
                        <p className="mt-1 text-xl font-bold text-[#173f35]">
                          ₱{Number(service.price).toFixed(2)}
                          <span className="ml-1 text-sm font-normal text-gray-500">
                            / {service.unit}
                          </span>
                        </p>
                      </div>

                      <p className={`mt-4 text-sm font-semibold ${
                        isSelected ? "text-[#173f35]" : "text-gray-400"
                      }`}>
                        {isSelected ? "✓ Selected" : "Select this service"}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </section>

        {!loading && !message && services.length > 0 && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">
            <div>
              <p className="font-semibold text-gray-900">
                Ready to save your preferences?
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {selectedServices.length} service(s) selected.
              </p>
            </div>

            <Button
              onClick={handleSave}
              disabled={saving || selectedServices.length === 0}
              className="w-full rounded-full bg-[#173f35] px-8 py-6 font-semibold text-white hover:bg-[#245849] sm:w-auto"
            >
              {saving ? "Saving..." : "Save Selection"}
            </Button>
          </div>
        )}
      </div>

      <footer className="border-t border-gray-200 bg-white py-6 text-center text-sm text-gray-500">
        © 2026 Labadab. All rights reserved.
      </footer>
    </main>
  );
}
