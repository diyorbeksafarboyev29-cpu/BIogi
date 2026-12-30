import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    isActive
      ? "text-indigo-600 font-semibold"
      : "text-slate-600 hover:text-slate-900 transition";

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="text-xl font-bold text-indigo-600 tracking-tight"
        >
          Blogify
        </Link>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <NavLink to="/" end className={navClass}>
            Home
          </NavLink>
          <NavLink to="/posts" className={navClass}>
            Posts
          </NavLink>
          <Link
            to="/auth"
            className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
          >
            Login
          </Link>
        </nav>

        {/* Mobile button */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="md:hidden px-3 py-1.5 rounded-lg border border-slate-200 text-sm text-slate-700"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="md:hidden border-t border-slate-100 bg-white px-6 py-4 flex flex-col gap-3 text-sm font-medium">
          <NavLink
            to="/"
            end
            className={navClass}
            onClick={() => setOpen(false)}
          >
            Home
          </NavLink>
          <NavLink
            to="/posts"
            className={navClass}
            onClick={() => setOpen(false)}
          >
            Posts
          </NavLink>
          <Link
            to="/auth"
            onClick={() => setOpen(false)}
            className="w-fit px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
          >
            Login
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
