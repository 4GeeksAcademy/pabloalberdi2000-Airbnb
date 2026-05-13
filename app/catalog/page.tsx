"use client";

import { useMemo, useState } from "react";
import CardAlojamiento from "@/components/CardAlojamiento";
import Navbar from "@/components/Navbar";
import { alojamientos } from "@/data/alojamientos";

const CatalogPage = () => {
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<"asc" | "desc">("asc");

  const resultados = useMemo(() => {
    return alojamientos
      .filter((item) => item.title.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => (sortMode === "asc" ? a.price - b.price : b.price - a.price));
  }, [query, sortMode]);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <Navbar onSearch={setQuery} />
      <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
        <section className="mb-4 flex items-center justify-between">
          <p className="text-sm text-stone-700">{resultados.length} alojamientos encontrados</p>
          <button
            onClick={() => setSortMode((prev) => (prev === "asc" ? "desc" : "asc"))}
            className="rounded-full border border-stone-300 px-4 py-2 text-sm"
          >
            Orden: {sortMode === "asc" ? "Ascendente" : "Descendente"}
          </button>
        </section>
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-[3fr_2fr]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {resultados.map((item) => (
              <CardAlojamiento
                key={item.id}
                id={item.id}
                title={item.title}
                price={item.price}
                rating={item.rating}
                image={item.images[0]}
                location={item.location}
              />
            ))}
          </div>
          <aside className="hidden min-h-[420px] rounded-2xl border border-stone-300 bg-stone-100 p-4 lg:block">
            <p className="font-semibold text-stone-700">Mapa</p>
          </aside>
        </section>
      </main>
      <button className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-stone-900 px-5 py-3 text-sm font-semibold text-white lg:hidden">
        Mapa
      </button>
    </div>
  );
};

export default CatalogPage;