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
  return (
    <div className="flex h-17.5 w-full items-center justify-around bg-[#E3FBF0] font-sans text-[14px]">
      <a href="#" className="text-[#0F4F57]">
        <img src={logo} alt="Logo" />
      </a>

      <div className="links">
        <ul className="flex gap-7">
          {links.map((label) => (
            <li key={label}>
              <a href="#" className="text-[#0F4F57]">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="sign">
        <a href="#" className="text-[#0F4F57]">
          Sign in
        </a>
      </div>
    </div>
  );
}