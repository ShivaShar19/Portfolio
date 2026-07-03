import { NavLink } from "react-router-dom";
import { FaMoon } from "react-icons/fa";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Projects", path: "/projects" },
  { name: "Resume", path: "/resume" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-blue-900/30 bg-[#050B18]/90 backdrop-blur-lg">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <NavLink
          to="/"
          className="text-3xl font-bold tracking-wider text-blue-500"
        >
          SS
        </NavLink>

        {/* Nav Links */}
        <nav className="hidden gap-8 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm transition duration-300 ${
                  isActive
                    ? "text-blue-400"
                    : "text-gray-300 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* Theme Icon */}
        <button className="text-white transition hover:text-blue-400">
          <FaMoon />
        </button>

      </div>

    </header>
  );
}

export default Navbar;