"use client";

import { useMemo, useState } from "react";

interface TarjetaReservaProps {
  pricePerNight: number;
  maxGuests: number;
}

const TarjetaReserva = ({ pricePerNight, maxGuests }: TarjetaReservaProps) => {
  const [guestCount, setGuestCount] = useState(1);

  const total = useMemo(() => pricePerNight * guestCount, [pricePerNight, guestCount]);

  return (
    <aside className="sticky top-24 rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
      <p className="text-xl font-bold text-stone-900">{pricePerNight} EUR / noche</p>
      <div className="mt-4 flex items-center justify-between rounded-xl border border-stone-200 p-3">
        <p className="text-sm font-medium text-stone-700">Huespedes</p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGuestCount((prev) => Math.max(1, prev - 1))}
            className="h-8 w-8 rounded-full border border-stone-300"
          >
            -
          </button>
          <span className="w-6 text-center">{guestCount}</span>
          <button
            onClick={() => setGuestCount((prev) => Math.min(maxGuests, prev + 1))}
            className="h-8 w-8 rounded-full border border-stone-300"
          >
            +
          </button>
        </div>
      </div>
      <p className="mt-4 text-sm text-stone-700">Total estimado: {total} EUR</p>
      <button className="mt-4 w-full rounded-xl bg-orange-500 px-4 py-3 font-semibold text-white transition hover:bg-orange-600">
        Reservar
      </button>
    </aside>
  );
};

export default TarjetaReserva;