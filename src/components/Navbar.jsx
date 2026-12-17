import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, BookOpen } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Home", path: "/" },
    { name: "Explore", path: "/explore" },
    { name: "Categories", path: "/categories" },
    { name: "My Learning", path: "/my-learning" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="container-main h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" onClick={closeMenu}>
          <div className="bg-teal-700 text-white p-2 rounded-lg">
            <BookOpen size={22} />
          </div>

          <span className="text-2xl font-bold text-slate-900">
            Skill<span className="text-teal-700">Aid</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {links.map(function (link) {
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "text-teal-700 font-semibold"
                    : "text-slate-600 hover:text-teal-700 font-medium"
                }
              >
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        <button
          className="lg:hidden text-slate-700"
          onClick={function () {
            setMenuOpen(!menuOpen);
          }}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="lg:hidden bg-white border-t border-slate-200 p-5 flex flex-col gap-5">
          {links.map(function (link) {
            return (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive
                    ? "text-teal-700 font-semibold"
                    : "text-slate-600 font-medium"
                }
              >
                {link.name}
              </NavLink>
            );
          })}
        </nav>
      )}
    </header>
  );
}

export default Navbar;