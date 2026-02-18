"use client";

import Image from "next/image";
import { ShoppingCart, MapPin, Heart } from "lucide-react";
import { useState } from "react";

interface FlightCard {
  id: number;
  city: string;
  imageUrl: string;
  classType: string;
  price: number;
  airport: string;
  isFavorite: boolean;
}

const flights: FlightCard[] = [
  {
    id: 1,
    city: "New York",
    imageUrl:
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=600&fit=crop",
    classType: "Economy",
    price: 120,
    airport: "JFK",
    isFavorite: false,
  },
  {
    id: 2,
    city: "San Francisco",
    imageUrl:
      "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&h=600&fit=crop",
    classType: "Premium economy",
    price: 240,
    airport: "SFO",
    isFavorite: false,
  },
];

export default function Home() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 py-8 px-4 sm:py-16">
      <main className="flex w-full flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
        {flights.map((flight) => (
          <div
            key={flight.id}
            className={`group relative w-full max-w-xs overflow-hidden rounded-[32px] bg-white shadow-2xl transition-transform duration-300 sm:w-80 md:w-80 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(15,23,42,0.35)]`}
          >
            {flight.id === 1 ? (
              // Tarjeta estilo New York (texto sobre la imagen)
              <div className="relative h-96 w-full overflow-hidden">
                <Image
                  src={flight.imageUrl}
                  alt={flight.city}
                  width={400}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />

                <button
                  onClick={() => toggleFavorite(flight.id)}
                  className="absolute right-4 top-4 rounded-full bg-white/90 p-2 shadow-md transition-all duration-200 hover:bg-white hover:scale-110"
                >
                  <Heart
                    size={20}
                    className={`transition-colors ${
                      favorites.includes(flight.id)
                        ? "fill-red-500 text-red-500"
                        : "text-gray-400"
                    }`}
                  />
                </button>

                <div className="absolute inset-x-0 bottom-0 z-10 p-6 pt-10">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {flight.city}
                    </h2>
                    <p className="text-sm font-medium tracking-wide text-white/80">
                      {flight.classType}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-sm">
                    <div className="flex items-end gap-1 text-white">
                      <span className="text-xs font-medium uppercase tracking-wide text-white/80">
                        from
                      </span>
                      <span className="text-2xl font-semibold leading-none">
                        ${flight.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                      <MapPin size={14} className="text-white" />
                      <span className="text-xs font-semibold uppercase tracking-wide text-white">
                        {flight.airport}
                      </span>
                    </div>
                  </div>

                  <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-sm font-semibold text-gray-900 shadow-[0_18px_40px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0">
                    <ShoppingCart size={18} className="text-gray-900" />
                    Search flight
                  </button>
                </div>
              </div>
            ) : (
              // Tarjeta estilo San Francisco (imagen arriba, contenido en blanco)
              <div className="flex flex-col">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={flight.imageUrl}
                    alt={flight.city}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-4 p-6 pb-5">
                  <div className="flex flex-col gap-1">
                    <h2 className="text-2xl font-semibold tracking-tight text-gray-900">
                      {flight.city}
                    </h2>
                    <p className="text-sm font-medium tracking-wide text-gray-500">
                      {flight.classType}
                    </p>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-end gap-1 text-gray-900">
                      <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                        from
                      </span>
                      <span className="text-2xl font-semibold leading-none">
                        ${flight.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1">
                      <MapPin size={14} className="text-gray-600" />
                      <span className="text-xs font-semibold uppercase tracking-wide text-gray-800">
                        {flight.airport}
                      </span>
                    </div>
                  </div>

                  <div className="mt-2 flex items-center gap-3">
                    <button className="flex-1 rounded-full bg-black py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-gray-900 active:scale-95">
                      Search flight
                    </button>
                    <button
                      onClick={() => toggleFavorite(flight.id)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-400 shadow-sm transition-all duration-200 hover:border-red-400 hover:text-red-500"
                    >
                      <Heart
                        size={18}
                        className={`transition-colors ${
                          favorites.includes(flight.id)
                            ? "fill-red-500 text-red-500"
                            : "text-gray-400"
                        }`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </main>
    </div>
  );
}
