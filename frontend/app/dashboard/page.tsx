
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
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

  useEffect(() => {
    const fetchServices = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          "http://127.0.0.1:8000/api/services",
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

  try {
    const response = await fetch(
      "http://127.0.0.1:8000/api/service-preferences",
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
  }
};

  const handleLogout = async () => {
    const token = localStorage.getItem("authToken");

    try {
      if (token) {
        await fetch("http://127.0.0.1:8000/api/logout", {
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
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Welcome to Labadab!
            </h1>
            <p className="mt-1 text-gray-600">
              Select your preferred laundry services.
            </p>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </header>

        <section>
          <h2 className="mb-4 text-xl font-semibold">
            Available Services
          </h2>

          {loading ? (
            <p>Loading services...</p>
          ) : message ? (
            <p className="text-red-600">{message}</p>
          ) : services.length === 0 ? (
            <p>No available services at the moment.</p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card key={service.id}>
                  <CardHeader>
                    <CardTitle>{service.name}</CardTitle>
                    <CardDescription>
                      {service.description || "No description available."}
                    </CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="mb-4 font-semibold">
                      ₱{Number(service.price).toFixed(2)} / {service.unit}
                    </p>

                    <label className="flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={selectedServices.includes(service.id)}
                        onChange={() => handleSelection(service.id)}
                        className="h-4 w-4"
                      />
                      <span className="text-sm">Select this service</span>
                    </label>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </section>

        {!loading && !message && services.length > 0 && (
          <Button onClick={handleSave}>
            Save Selection
          </Button>
        )}
      </div>
    </main>
  );
}
