import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaMoon, FaBars, FaTimes } from "react-icons/fa";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Resume", path: "/resume" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-blue-900/30 bg-[#050B18]/90 backdrop-blur-lg">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-bold tracking-wider text-blue-500"
        >
          SHIVAM
        </NavLink>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                isActive
                  ? "text-blue-400"
                  : "text-gray-300 hover:text-white"
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          <button className="hidden md:block text-white">
            <FaMoon />
          </button>

          <button
            className="text-white md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {menuOpen && (
        <div className="border-t border-gray-800 bg-[#050B18] md:hidden">

          <nav className="flex flex-col p-4">

            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-gray-300 hover:text-blue-400"
              >
                {link.name}
              </NavLink>
            ))}

          </nav>

        </div>
      )}
    </header>
  );
}

export default Navbar;