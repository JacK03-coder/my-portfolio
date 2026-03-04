import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Connect", href: "#contact" },
];

const Navbar = ({ isDark, setIsDark }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <header className="site-nav sticky top-0 z-50 bg-transparent">
      <nav className="mx-auto w-full max-w-6xl px-4 py-4 md:px-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="menu-button rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition"
            >
              {isDark ? "Light" : "Dark"}
            </button>
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="menu-button rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition"
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <ul className="mt-4 hidden items-center gap-2 lg:mt-0 lg:flex lg:justify-end lg:gap-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={handleLinkClick}
                className="nav-link rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.11em] transition"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="menu-button rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] transition"
            >
              {isDark ? "Light" : "Dark"}
            </button>
          </li>
        </ul>

        {isMenuOpen && (
          <ul className="menu-panel mt-3 grid gap-2 rounded-xl p-2 lg:hidden">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="mobile-link block rounded-lg px-3 py-2 text-sm font-medium transition"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
