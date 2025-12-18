import { Link } from "react-router";

const cars = Array.from({ length: 9 }).map((_, i) => ({
  id: i + 1,
  title: `Car Service #${i + 1}`,
  desc: "Short description about the service goes here.",
}));

export default function Cars() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[--color-brand] font-semibold">Services</p>
          <h1 className="mt-2 text-4xl font-bold">Browse All Services</h1>
          <p className="mt-3 text-gray-600 max-w-xl">
            The Majority Have Suffered Alteration In Some Form, By Injected
            Humour, Or Randomised Words Which Don&apos;t Look Even Slightly
            Believable.
          </p>
        </div>

        <input
          className="w-full md:w-[320px] rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-[--color-brand]/30"
          placeholder="Search services..."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((c) => (
          <Link
            key={c.id}
            to={`/cars/${c.id}`}
            className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition block"
          >
            <div className="h-[210px] w-full rounded-xl bg-gray-100" />

            <h3 className="mt-5 text-2xl font-bold text-gray-800">
              {c.title}
            </h3>

            <p className="mt-2 text-gray-600">{c.desc}</p>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-lg font-semibold text-[--color-brand]">
                Price : $20.00
              </span>
              <span className="text-[--color-brand] text-2xl transition group-hover:translate-x-1">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
