import { Link } from "react-router";

type Props = {
  title: string;
  price: string;
  image: string;
  to?: string;
};

export default function ServiceCard({ title, price, image, to = "/" }: Props) {
  return (
    <Link
      to={to}
      className="group block rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition"
    >
      <img
        src={image}
        alt={title}
        className="h-[210px] w-full rounded-xl object-cover"
      />

      <h3 className="mt-5 text-2xl font-bold text-gray-800">{title}</h3>

      <div className="mt-5 flex items-center justify-between">
        <p className="text-lg font-semibold text-brand">Price : {price}</p>
        <span className="text-brand text-2xl transition group-hover:translate-x-1">
          →
        </span>
      </div>
    </Link>
  );
}
