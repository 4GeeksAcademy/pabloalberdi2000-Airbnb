"use client";

import { useEffect, useMemo, useState } from "react";
import CardAlojamiento from "@/components/CardAlojamiento";
import FiltroCategorias from "@/components/FiltroCategorias";
import Navbar from "@/components/Navbar";
import { alojamientos, categorias } from "@/data/alojamientos";

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const visibles = useMemo(() => {
    return alojamientos.filter((item) => {
      const byCategory = activeCategory === "Todas" || item.category === activeCategory;
      const byQuery = item.title.toLowerCase().includes(query.toLowerCase());
      return byCategory && byQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="min-h-screen bg-[var(--surface)]">
      <Navbar onSearch={setQuery} />
      <FiltroCategorias
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
        categories={categorias}
      />
      <main className="mx-auto w-full max-w-6xl px-4 pb-10 sm:px-6">
        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-72 animate-pulse rounded-2xl bg-stone-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibles.map((item) => (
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
        )}
      </main>
    </div>
  );
}
