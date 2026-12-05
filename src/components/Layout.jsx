import { useState } from "react";
import { NavLink, Link, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { BRAND, TELEGRAM_URL } from "../data";

const links = [
  { to: "/", label: "Home" },
  { to: "/works", label: "Works" },
  { to: "/contact", label: "Contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const linkClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      isActive ? "bg-sky text-navy-900" : "text-sky hover:bg-sky/10"
    }`;

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-sky/20 bg-navy-900/70 px-5 py-2.5 backdrop-blur-xl">
        <Link to="/" className="font-display text-lg font-bold tracking-tight text-white">
          Yared<span className="text-sky">Edits</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-full bg-sky px-5 py-2 text-sm font-semibold text-navy-900 transition hover:bg-sky-soft md:inline-block"
        >
          Let's Talk
        </a>

        <button
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span className={`h-0.5 w-6 bg-sky transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-6 bg-sky transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-6 bg-sky transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 flex max-w-5xl flex-col gap-1 rounded-3xl border border-sky/20 bg-navy-900/95 p-3 backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-sky/15 px-4 py-6 text-center text-sm text-sky/70 sm:px-6 sm:py-8">
      © {new Date().getFullYear()} {BRAND}. All rights reserved.
    </footer>
  );
}

export default function Layout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-navy-900">
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
