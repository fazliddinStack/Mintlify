import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/fullicon.svg";

const links = [
  "Documentation",
  "Customers",
  "Pricing",
  "Blog",
  "Careers",
  "Enterprise",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="relative z-50 w-full bg-[#E3FBF0] font-sans text-[14px]">
      <div className="flex h-17.5 w-full items-center justify-between px-5 lg:justify-around lg:px-0">
        <a href="#" className="text-[#0F4F57]">
          <img src={logo} alt="Logo" />
        </a>

        {/* Desktop links */}
        <ul className="hidden gap-7 lg:flex">
          {links.map((label) => (
            <li key={label}>
              <a href="#" className="text-[#0F4F57]">
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <a href="#" className="text-[#0F4F57]">
            Sign in
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="cursor-pointer text-[#0F4F57] lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="absolute top-full left-0 w-full border-t border-[#0F4F57]/10 bg-[#E3FBF0] px-5 pb-5 shadow-md lg:hidden">
          <ul className="flex flex-col">
            {links.map((label) => (
              <li key={label} className="border-b border-[#0F4F57]/10">
                <a
                  href="#"
                  className="block py-3 text-[#0F4F57]"
                  onClick={() => setOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a href="#" className="block py-3 text-[#0F4F57]">
                Sign in
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}