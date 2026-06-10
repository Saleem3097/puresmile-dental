import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E8E4DE] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold text-[#C9A84C]">
            PureSmile
          </h1>
        </div>

        <div className="hidden md:flex gap-8 font-medium">
          <a href="#services" className="hover:text-[#C9A84C]">
            Services
          </a>

          <a href="#doctors" className="hover:text-[#C9A84C]">
            Doctors
          </a>

          <a href="#reviews" className="hover:text-[#C9A84C]">
            Reviews
          </a>

          <a href="#contact" className="hover:text-[#C9A84C]">
            Contact
          </a>
        </div>

        <button className="hidden md:block bg-[#C9A84C] text-white px-5 py-3 rounded-lg hover:opacity-90">
          Book Appointment
        </button>

        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden px-6 pb-5 flex flex-col gap-4">
          <a href="#services">Services</a>
          <a href="#doctors">Doctors</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
      )}
    </nav>
  );
}