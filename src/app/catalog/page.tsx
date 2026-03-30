"use client";

import Navbar from "@/components/Navbar";
import { useState } from "react";
import FilterSidebar from "@/components/FilterSidebar";
import CarCard from "@/components/CarCard";

const cars = [
  { id: 1, name: "Tesla Model 3", brand: "Tesla", fuel: "Electric", price: 42000, mileage: 12000, img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89", year: 2024, owner: "1st", transmission: "Automatic", color: "White", features: ["Navigation", "Backup Camera"] },
  { id: 2, name: "BMW M340i", brand: "BMW", fuel: "Petrol", price: 48500, mileage: 24000, img: "https://images.unsplash.com/photo-1555215695-3004980ad54e", year: 2023, owner: "1st", transmission: "Automatic", color: "Black", features: ["Sunroof", "Navigation"] },
  { id: 3, name: "Audi RS5", brand: "Audi", fuel: "Petrol", price: 59900, mileage: 31000, img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6", year: 2022, owner: "2nd", transmission: "Automatic", color: "Red", features: ["Sunroof", "Bluetooth"] },
  {
    id: 4,
    name: "Hyundai i20",
    brand: "Hyundai",
    fuel: "Petrol",
    transmission: "Manual",
    color: "White",
    price: 500000,
    mileage: 20000,
  }
];

export default function CatalogPage() {
  const [brand, setBrand] = useState<string | null>(null);
  const [fuel, setFuel] = useState<string | null>(null);

  const [filters, setFilters] = useState<any>({});
  const filtered = cars.filter((car) => {
    return (
      (!filters.search ||
        car.name.toLowerCase().includes(filters.search.toLowerCase())) &&

      (!filters.brand?.length || filters.brand.includes(car.brand)) &&

      (!filters.fuel?.length || filters.fuel.includes(car.fuel)) &&

      (!filters.color?.length || filters.color.includes(car.color)) &&

      (!filters.transmission?.length ||
        filters.transmission.includes(car.transmission)) &&

      (!filters.price || car.price <= filters.price)
    );
  });
  return (
    <main className="min-h-screen bg-[#0b1b36] text-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 py-24 flex gap-12">

        <FilterSidebar
          filters={filters}
          setFilters={setFilters}
        />

        <div className="flex-1">
          <h1 className="text-5xl font-bold mb-12">
            Vehicle Catalog
          </h1>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}