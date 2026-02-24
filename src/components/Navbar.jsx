import { Link } from "react-router-dom";
import logo from "../assets/images/logo.png";
import home from "../assets/images/home_logo.png";

const navLinks = [
  { label: "HOME", active: true },
  { label: "PRICING", active: false },
  { label: "BENEFITS", active: false },
  { label: "LISTINGS", active: false },
  { label: "TENANT MANAGEMENT", active: false },
];

function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-light-blue w-full">
      <div className="max-w-[1280px] mx-auto flex items-center justify-between px-6 py-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex-shrink-0 flex flex-row items-center gap-[5px]"
        >
          <img src={home} alt="Home" className="h-6" />
          <p className="font-figtree text-[24px] text-[#0F1114] font-extrabold tracking-wide align-middle">
            Gable
          </p>
        </Link>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center bg-[#ffffff] rounded-full p-1 ">
          {navLinks.map((link) => (
            <li key={link.label} className="h-[46px] flex items-center">
              <a
                href="#"
                className={`
                  font-figtree text-[12px] font-semibold tracking-wide align-middle px-5 py-[13px] rounded-full
                  transition-colors duration-200 whitespace-nowrap
                  ${
                    link.active
                      ? "bg-[#004CE5] text-white"
                      : "text-black hover:bg-slate-100"
                  }
                `}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Sign In */}
        <Link
          to="/signin"
          className="font-figtree text-[12px] font-semibold tracking-wide text-primary border border-primary
                     rounded-full px-6 py-[13px] hover:bg-[#004CE5] hover:text-white transition-colors duration-200"
        >
          SIGN IN
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
