import { useParams, Link } from "react-router";

export default function CarDetails() {
  const { id } = useParams();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link to="/cars" className="text-sm text-gray-600 hover:text-gray-900">
        ← Back to Cars
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="h-72 rounded-2xl border bg-gray-100" />

        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Car Details #{id}</h1>
          <p className="text-gray-600">
            This is a placeholder page. We’ll replace it with the exact Figma
            design.
          </p>

          <button className="rounded-xl bg-black px-5 py-3 text-white">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
