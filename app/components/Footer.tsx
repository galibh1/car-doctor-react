import logo from "../assets/images/logo.png";

export default function Footer() {
  return (
    <footer className="bg-[#151515] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="Car Doctor" className="h-10 w-auto" />
              <span className="text-lg font-bold">Car Doctor</span>
            </div>

            <p className="mt-5 text-white/70 text-sm leading-relaxed max-w-xs">
              Edwin Diaz is a software and web technologies engineer, a life
              coach trainer who is also a serial.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {["G", "t", "in", "f"].map((x) => (
                <span
                  key={x}
                  className="h-9 w-9 rounded-full bg-white/10 hover:bg-white/15 transition grid place-items-center text-sm font-semibold"
                >
                  {x}
                </span>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-lg">About</h4>
            <ul className="mt-5 space-y-3 text-white/70 text-sm">
              <li className="hover:text-white cursor-pointer">Home</li>
              <li className="hover:text-white cursor-pointer">Service</li>
              <li className="hover:text-white cursor-pointer">Contact</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-lg">Company</h4>
            <ul className="mt-5 space-y-3 text-white/70 text-sm">
              <li className="hover:text-white cursor-pointer">Why Car Doctor</li>
              <li className="hover:text-white cursor-pointer">About</li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg">Support</h4>
            <ul className="mt-5 space-y-3 text-white/70 text-sm">
              <li className="hover:text-white cursor-pointer">Support Center</li>
              <li className="hover:text-white cursor-pointer">Feedback</li>
              <li className="hover:text-white cursor-pointer">Accessibility</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-8 text-center text-white/60 text-sm">
          © {new Date().getFullYear()} Car Doctor. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
