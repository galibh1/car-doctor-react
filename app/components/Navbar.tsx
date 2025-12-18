import { NavLink } from "react-router";
import logo from "../assets/images/logo.png";

const item =
  "text-[15px] font-medium text-gray-700 hover:text-gray-900 transition";

export default function Navbar() {
  return (
    <header className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-5 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-2">
          <img src={logo} alt="Car Doctor" className="h-9 w-auto" />
          <span className="text-lg font-bold text-gray-900">Car Doctor</span>
        </NavLink>

        <nav className="hidden md:flex items-center gap-8">
          <NavLink to="/" end className={item}>
            Home
          </NavLink>
          <a href="#about" className={item}>
            About
          </a>
          <a href="#services" className={item}>
            Services
          </a>
          <a href="#blog" className={item}>
            Blog
          </a>
          <a href="#contact" className={item}>
            Contact
          </a>
        </nav>

        <button className="rounded-lg border border-brand px-6 py-2.5 text-brand font-medium hover:bg-brand hover:text-white transition">
          Appointment
        </button>
      </div>
    </header>
  );
}
