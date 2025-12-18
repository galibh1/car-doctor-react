import type { Route } from "./+types/home";
import { NavLink } from "react-router";
import { useMemo } from "react";

/* ---------------- IMAGES ---------------- */

// hero / about
import heroBg from "../assets/images/hero-mechanic.jpeg";
import about1 from "../assets/images/hero-mechanic.jpeg";
import about2 from "../assets/images/hero-parts.png";

// services
import s1 from "../assets/images/service-1.png";
import s2 from "../assets/images/service-2.png";
import s3 from "../assets/images/service-3.png";
import s4 from "../assets/images/service-4.png";
import s5 from "../assets/images/service-5.png";
import s6 from "../assets/images/service-6.png";

// products
import p1 from "../assets/images/Group 48.png";
import p2 from "../assets/images/Group 49.png";
import p3 from "../assets/images/Group 56.png";
import p4 from "../assets/images/Group 59.png";
import p5 from "../assets/images/Group 58.png";
import p6 from "../assets/images/Group 57.png";

// team
import t1 from "../assets/images/Rectangle 7.png";
import t2 from "../assets/images/Rectangle 7-2.png";
import t3 from "../assets/images/Rectangle 7-3.png";

// features
import icShield from "../assets/images/Group 38729.svg";
import icHeadset from "../assets/images/Group 38731.svg";
import icWrench from "../assets/images/Wrench.svg";
import icBox from "../assets/images/Group 38730.svg";
import icSupport from "../assets/images/Group.svg";

// testimonial cards
import testimonial1 from "../assets/images/Group 84.png";
import testimonial2 from "../assets/images/Group 85.png";

// social strip
import socialStrip from "../assets/images/Group 38728.png";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Car Doctor" }];
}

const BRAND = "#FF3811";

/* ---------------- HELPERS ---------------- */

function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-7xl px-4">{children}</div>;
}

function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="text-sm font-semibold text-[#FF3811]">{eyebrow}</p>
      <h2 className="mt-2 text-4xl font-extrabold text-[#151515]">{title}</h2>
      <p className="mt-4 text-[15px] leading-7 text-gray-500">{subtitle}</p>
    </div>
  );
}

/* ---------------- PAGE ---------------- */

export default function Home() {
  const services = useMemo(
    () => [
      { title: "Electrical System", price: "$20.00", image: s1, to: "/cars/1" },
      { title: "Engine Diagnostics", price: "$20.00", image: s2, to: "/cars/2" },
      { title: "Auto Car Repair", price: "$20.00", image: s3, to: "/cars/3" },
      { title: "Electrical System", price: "$20.00", image: s4, to: "/cars/4" },
      { title: "Engine Diagnostics", price: "$20.00", image: s5, to: "/cars/5" },
      { title: "Auto Car Repair", price: "$20.00", image: s6, to: "/cars/6" },
    ],
    []
  );

  const products = useMemo(
    () => [
      { title: "Car Engine Plug", price: "$20.00", image: p1 },
      { title: "Car Air Filter", price: "$20.00", image: p2, highlight: true },
      { title: "Cools Led Light", price: "$20.00", image: p3 },
      { title: "Cools Led Light", price: "$20.00", image: p4 },
      { title: "Cools Led Light", price: "$20.00", image: p5 },
      { title: "Cools Led Light", price: "$20.00", image: p6 },
    ],
    []
  );

  const team = useMemo(
    () => [
      { name: "Car Engine Plug", role: "Engine Expert", image: t1 },
      { name: "Car Engine Plug", role: "Engine Expert", image: t2 },
      { name: "Car Engine Plug", role: "Engine Expert", image: t3 },
    ],
    []
  );

  const features = useMemo(
    () => [
      
    
      { label: "24/7 Support", icon: icHeadset },
      { label: "Best Equipment", icon: icWrench },
      { label: "100% Guaranty", icon: icBox },
      { label: "Timely Delivery", icon: icSupport },
    ],
    []
  );

  return (
    <div className="bg-white">

      {/* HERO */}
      <section className="pb-24">
        <Container>
          <div
            className="relative mt-4 h-[520px] overflow-hidden rounded-3xl bg-cover bg-center"
            style={{ backgroundImage: `url(${heroBg})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />

            <div className="relative z-10 flex h-full items-center">
              <div className="max-w-xl px-10 text-white">
                <h1 className="text-5xl font-extrabold leading-tight">
                  Affordable Price <br /> For Car Servicing
                </h1>

                <p className="mt-6 text-white/80">
                  There Are Many Variations Of Passages Of Available, But The
                  Majority Have Suffered Alteration In Some Form
                </p>

                <div className="mt-8 flex gap-4">
                  <button className="rounded-xl bg-[#FF3811] px-8 py-4 font-semibold">
                    Discover More
                  </button>
                  <button className="rounded-xl border border-white px-8 py-4 font-semibold">
                    Latest Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24">
        <Container>
          <div className="grid gap-16 lg:grid-cols-2 items-center">
            <div className="relative">
              <img src={about1} className="w-[86%] rounded-3xl" />
              <img
                src={about2}
                className="absolute -bottom-10 right-0 w-[58%] rounded-3xl border-8 border-white shadow-lg"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#FF3811]">About Us</p>
              <h2 className="mt-3 text-4xl font-extrabold">
                We are qualified <br /> & of experience <br /> in this field
              </h2>
              <p className="mt-5 text-gray-500">
                There are many variations of passages of Lorem Ipsum
Available, but the majority have suffered alteration in some
Form. By injected humour, or randomised words which don't
Look even slightly Believable.


              </p>
              <p className="mt-5 text-gray-500">The majority have suffered alteration in some form, by injected
Humour, or randomised words which don't look even slightly
Believable</p>
              <button className="mt-8 rounded-xl bg-[#FF3811] px-8 py-4 text-white">
                Get More Info
              </button>
            </div>
          </div>
        </Container>
      </section>

      {/* SERVICES */}
      <section id="services" className="pb-24">
        <Container>
          <SectionHeading
            eyebrow="Service"
            title="Our Service Area"
            subtitle="The Majority Have Suffered Alteration In Some Form."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <NavLink
                key={s.to}
                to={s.to}
                className="rounded-2xl border p-6 hover:shadow-md"
              >
                <img src={s.image} className="h-[210px] w-full rounded-xl" />
                <h3 className="mt-5 text-2xl font-extrabold">{s.title}</h3>
                <p className="mt-4 font-semibold text-[#FF3811]">
                  Price : {s.price}
                </p>
              </NavLink>
            ))}
          </div>
        </Container>
      </section>

      {/* PRODUCTS */}
      <section className="pb-24">
        <Container>
          <SectionHeading
            eyebrow="Popular Products"
            title="Browse Our Products"
            subtitle="The Majority Have Suffered Alteration In Some Form."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <div
                key={p.image}
                className={`rounded-2xl border p-6 ${
                  p.highlight ? "shadow-[0_30px_80px_rgba(0,0,0,0.18)]" : ""
                }`}
              >
                <div className="bg-[#F5F5F5] p-6 rounded-xl">
                  <img src={p.image} className="mx-auto h-[120px]" />
                </div>
                <div className="mt-4 text-center text-[#FF912C]">★★★★★</div>
                <h3 className="mt-2 text-center font-extrabold">{p.title}</h3>
                <p className="text-center font-bold text-[#FF3811]">{p.price}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TEAM */}
      <section className="pb-24">
        <Container>
          <SectionHeading
            eyebrow="Team"
            title="Meet Our Team"
            subtitle="The Majority Have Suffered Alteration In Some Form."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <div key={m.image} className="rounded-2xl border p-6">
                <img src={m.image} className="h-[280px] w-full rounded-xl" />
                <div className="mt-5 text-center">
                  <h3 className="font-extrabold">{m.name}</h3>
                  <p className="text-gray-500">{m.role}</p>
                  <img src={socialStrip} className="mx-auto mt-4 h-[44px]" />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE US */}
      <section className="pb-24">
        <Container>
          <SectionHeading
            eyebrow="Core Features"
            title="Why Choose Us"
            subtitle="The Majority Have Suffered Alteration In Some Form."
          />

          <div className="flex flex-wrap justify-center gap-6">
            {features.map((f) => (
              <div
                key={f.label}
                className={`h-[120px] w-[170px] rounded-2xl border flex flex-col items-center justify-center gap-3 ${
                  f.active ? "bg-[#FF3811] text-white" : ""
                }`}
              >
                {f.icon && <img src={f.icon} className="h-10" />}
                <p className="font-bold text-sm">{f.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIAL */}
      <section className="pb-24">
        <Container>
          <SectionHeading
            eyebrow="Testimonial"
            title="What Customer Says"
            subtitle="The Majority Have Suffered Alteration In Some Form."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="border rounded-3xl p-10">
              <img src={testimonial1} />
            </div>
            <div className="border rounded-3xl p-10">
              <img src={testimonial2} />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
