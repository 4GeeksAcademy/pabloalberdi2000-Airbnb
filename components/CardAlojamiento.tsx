import Link from "next/link";

interface CardAlojamientoProps {
  id: string;
  title: string;
  price: number;
  rating: number;
  image: string;
  location?: string;
}

const CardAlojamiento = ({
  id,
  title,
  price,
  rating,
  image,
  location,
}: CardAlojamientoProps) => {
  return (
    <Link
      href={`/rooms/${id}`}
      className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <img
        src={image}
        alt={title}
        className="h-56 w-full object-cover transition group-hover:scale-[1.02]"
      />
      <div className="space-y-2 px-4 py-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-stone-900">{title}</h3>
          <p className="text-sm text-stone-700">{rating} *</p>
        </div>
        {location ? <p className="text-sm text-stone-600">{location}</p> : null}
        <p className="text-sm text-stone-800">
          <span className="font-semibold">{price} EUR</span> por noche
        </p>
      </div>
    </Link>
  );
};

export default CardAlojamiento;