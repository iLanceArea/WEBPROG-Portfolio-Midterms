import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { navLinks } from "../data/profile";
import useActiveSection from "../hooks/useActiveSection";
import ThemeToggle from "./ThemeToggle";
import { CloseIcon, MenuIcon } from "./Icons";

const sectionIds = navLinks.map((l) => l.id);

export default function Navbar({ name, theme, onToggleTheme }) {
  const [open, setOpen] = useState(false); // mobile menu toggle
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";
  const active = useActiveSection(sectionIds, onHome);

  // On "/" scroll to the section; from another page go home first, then scroll.
  const goTo = (id) => {
    setOpen(false);
    if (onHome) {
      document.getElementById(id)?.scrollIntoView();
    } else {
      navigate("/", { state: { scrollTo: id } });
    }
  };

  const linkClass = (isActive) =>
    `inline-block rounded-lg px-3 py-2 text-sm font-medium transition ${
      isActive
        ? "text-indigo-600 dark:text-indigo-400"
        : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-950/80">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6" aria-label="Main">
        <button
          type="button"
          onClick={() => goTo("home")}
          className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          {name.split(" ")[0]}
          <span className="text-indigo-500">.</span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => goTo(id)}
                aria-current={onHome && active === id ? "true" : undefined}
                className={linkClass(onHome && active === id)}
              >
                {label}
              </button>
            </li>
          ))}
          <li>
            <Link
              to="/gallery"
              aria-current={pathname === "/gallery" ? "page" : undefined}
              className={linkClass(pathname === "/gallery")}
            >
              Gallery
            </Link>
          </li>
          <li className="ml-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </li>
        </ul>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950 md:hidden"
        >
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => goTo(id)}
                className="block w-full rounded-lg px-3 py-3 text-left font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {label}
              </button>
            </li>
          ))}
          <li>
            <Link
              to="/gallery"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-3 font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Gallery
            </Link>
          </li>
        </ul>
      )}
    </header>
  );
}
