
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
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

type Preference = {
  id: number;
  service: Service;
};

export default function SelectedServicesPage() {
  const router = useRouter();

  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchPreferences = async () => {
      const token = localStorage.getItem("authToken");

      if (!token) {
        router.push("/login");
        return;
      }

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/service-preferences`,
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
          throw new Error("Failed to load selected services.");
        }

        const data: Preference[] = await response.json();

        setSelectedServices(
          data.map((preference) => preference.service)
        );
      } catch {
        setMessage("Unable to load selected services. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPreferences();
  }, [router]);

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
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      localStorage.removeItem("authToken");
      localStorage.removeItem("user");
      router.push("/login");
    }
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Your Selected Services
            </h1>
            <p className="mt-1 text-gray-600">
              Here are your preferred laundry services.
            </p>
          </div>

          <Button variant="outline" onClick={handleLogout}>
            Logout
          </Button>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Selected Services</CardTitle>
          </CardHeader>

          <CardContent>
            {loading ? (
              <p className="text-sm text-gray-500">
                Loading selected services...
              </p>
            ) : message ? (
              <p className="text-sm text-red-600">{message}</p>
            ) : selectedServices.length > 0 ? (
              <ul className="space-y-3">
                {selectedServices.map((service) => (
                  <li
                    key={service.id}
                    className="rounded-md border bg-white p-4"
                  >
                    <h3 className="font-semibold">{service.name}</h3>
                    <p className="text-sm text-gray-600">
                      {service.description || "No description available."}
                    </p>
                    <p className="mt-2 text-sm font-medium">
                      ₱{Number(service.price).toFixed(2)} / {service.unit}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-gray-500">
                No services selected yet.
              </p>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard">
            <Button variant="outline">Edit Selection</Button>
          </Link>

          <Link href="/services">
            <Button>Back to Services</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
