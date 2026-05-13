"use client";

import { useState } from "react";

interface GaleriaFotosProps {
  images: string[];
}

const GaleriaFotos = ({ images }: GaleriaFotosProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-stone-200">
      <img
        src={images[currentIndex]}
        alt="Foto del alojamiento"
        className="h-64 w-full object-cover sm:h-96"
      />
      <div className="absolute inset-x-0 bottom-4 flex items-center justify-center gap-3">
        <button
          onClick={prevImage}
          className="rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-stone-800"
        >
          Anterior
        </button>
        <button
          onClick={nextImage}
          className="rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-stone-800"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default GaleriaFotos;