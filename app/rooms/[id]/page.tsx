"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import GaleriaFotos from "@/components/GaleriaFotos";
import Navbar from "@/components/Navbar";
import TarjetaReserva from "@/components/TarjetaReserva";
import { alojamientos } from "@/data/alojamientos";
import { Alojamiento } from "@/types";

const RoomDetailPage = () => {
  const params = useParams<{ id: string }>();
  const [room, setRoom] = useState<Alojamiento | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const found = alojamientos.find((item) => item.id === params.id) || null;
      setRoom(found);
      setIsLoading(false);
    }, 900);

    return () => clearTimeout(timer);
  }, [params.id]);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <Navbar onSearch={() => undefined} />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        {isLoading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-stone-200 sm:h-96" />
        ) : room ? (
          <section className="grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr]">
            <article className="space-y-5">
              <GaleriaFotos images={room.images} />
              <div>
                <h1 className="text-2xl font-bold text-stone-900">{room.title}</h1>
                <p className="mt-2 text-sm text-stone-700">
                  {room.rating} * ({room.reviews} resenas) - {room.location}
                </p>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-4">
                <p className="font-semibold text-stone-900">Anfitrion</p>
                <div className="mt-3 flex items-center gap-3">
                  <img
                    src={room.hostAvatar}
                    alt={room.hostName}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <p className="text-sm text-stone-700">
                    {room.hostName} - {room.hostExperienceYears} anos de experiencia
                  </p>
                </div>
              </div>
              <div className="rounded-2xl border border-stone-200 bg-white p-4">
                <p className="font-semibold text-stone-900">Servicios</p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm text-stone-700">
                  {room.amenities.map((amenity) => (
                    <span key={amenity} className="rounded-lg bg-stone-100 px-3 py-2">
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            <TarjetaReserva pricePerNight={room.price} maxGuests={room.maxGuests} />
          </section>
        ) : (
          <p className="text-stone-700">No se encontro el alojamiento solicitado.</p>
        )}
      </main>
    </div>
  );
};

export default RoomDetailPage;