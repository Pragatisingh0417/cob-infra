
import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [projectOpen, setProjectOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setProjectOpen(false);
  };

  const navClass = ({ isActive }) =>
    `font-medium transition-colors hover:text-primary ${
      isActive ? "text-primary" : "text-secondary"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* COB Infra Logo */}
       <Link
  to="/"
  onClick={closeMenu}
  className="flex shrink-0 items-center gap-3"
>
  <img
    src="/logo/main-logo.jpeg"
    alt="COB Infra Logo"
    className="h-14 w-14 rounded-full object-cover md:h-16 md:w-16"
  />

  <div className="flex flex-col">
    <h1 className="text-2xl font-extrabold tracking-tight text-secondary md:text-3xl">
      COB <span className="text-primary">Infra</span>
    </h1>

    <span className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-500 md:text-[10px]">
      Building Your Future
    </span>
  </div>
</Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">

          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass}>
            About
          </NavLink>

          {/* Projects Dropdown */}
          <div
            className="relative"
            onMouseLeave={() => setProjectOpen(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setProjectOpen(false);
            }}
          >
            <button
              onClick={() => setProjectOpen(!projectOpen)}
              aria-expanded={projectOpen}
              className={`flex items-center gap-1 py-6 font-medium
                hover:text-primary ${
                  location.pathname.startsWith("/projects")
                    ? "text-primary"
                    : "text-secondary"
                }`}
            >
              Projects

              <ChevronDown
                size={16}
                className={`transition-transform ${
                  projectOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {projectOpen && (
              <div className="absolute left-0 top-full w-52 rounded-md border border-gray-100 bg-white py-2 shadow-lg">

                <NavLink
                  to="/projects/residential"
                  onClick={closeMenu}
                  className="block px-5 py-3 text-sm hover:bg-orange-50 hover:text-primary"
                >
                  Residential
                </NavLink>

                <NavLink
                  to="/projects/commercial"
                  onClick={closeMenu}
                  className="block px-5 py-3 text-sm hover:bg-orange-50 hover:text-primary"
                >
                  Commercial
                </NavLink>

              </div>
            )}
          </div>

          <NavLink to="/contact" className={navClass}>
            Contact Us
          </NavLink>

        </nav>

        {/* CTA Button */}
      <Link
  to="/contact"
  onClick={closeMenu}
  className="hidden items-center justify-center rounded-md
    bg-primary-dark px-6 py-3 text-sm font-semibold text-white
    shadow-sm transition-all duration-300
    hover:bg-secondary hover:shadow-md lg:inline-flex"
>
  Get a Quote
</Link>

        {/* Mobile Menu Button */}
        <button
          className="text-secondary md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen(!menuOpen);
            setProjectOpen(false);
          }}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="flex flex-col gap-5 border-t border-gray-100 bg-white px-6 py-6 md:hidden">

          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={navClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/about"
            onClick={closeMenu}
            className={navClass}
          >
            About
          </NavLink>

          {/* Mobile Projects Dropdown */}
          <button
            onClick={() => setProjectOpen(!projectOpen)}
            aria-expanded={projectOpen}
            className="flex items-center justify-between font-medium text-secondary"
          >
            Projects

            <ChevronDown
              size={18}
              className={`transition-transform ${
                projectOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {projectOpen && (
            <div className="flex flex-col gap-4 border-l-2 border-primary pl-5">

              <NavLink
                to="/projects/residential"
                onClick={closeMenu}
                className={navClass}
              >
                Residential
              </NavLink>

              <NavLink
                to="/projects/commercial"
                onClick={closeMenu}
                className={navClass}
              >
                Commercial
              </NavLink>

            </div>
          )}

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={navClass}
          >
            Contact Us
          </NavLink>

          <Link
            to="/contact"
            onClick={closeMenu}
            className="rounded-md bg-primary py-3 text-center font-medium text-white"
          >
            Get a Quote
          </Link>

        </nav>
      )}
    </header>
  );
};

export default Header;
