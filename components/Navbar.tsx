"use client";

import Link from "next/link";
import { useState } from "react";

interface NavbarProps {
  onSearch: (query: string) => void;
}

const Navbar = ({ onSearch }: NavbarProps) => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleInput = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="text-xl font-bold tracking-tight text-stone-900">
          airnest
        </Link>
        <input
          aria-label="Buscar alojamiento"
          value={searchQuery}
          onChange={(event) => handleInput(event.target.value)}
          placeholder="Buscar destino"
          className="h-10 w-full rounded-full border border-stone-300 px-4 text-sm outline-none transition focus:border-orange-500"
        />
        <button className="rounded-full border border-stone-300 px-3 py-2 text-sm text-stone-700">
          Menu
        </button>
      </div>
    </header>
  );
};

export default Navbar;