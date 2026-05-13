interface FiltroCategoriasProps {
  activeCategory: string;
  onSelect: (category: string) => void;
  categories: string[];
}

const FiltroCategorias = ({
  activeCategory,
  onSelect,
  categories,
}: FiltroCategoriasProps) => {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              onClick={() => onSelect(category)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "border-stone-900 bg-stone-900 text-white"
                  : "border-stone-300 bg-white text-stone-700"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default FiltroCategorias;