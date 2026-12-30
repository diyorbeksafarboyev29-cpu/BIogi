import React from "react";
import { Link, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-100 bg-slate-50/70">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div className="space-y-2">
            <p className="text-lg font-bold text-indigo-600">Blogify</p>
            <p className="text-slate-500">
              Yangi maqolalar, foydali qo‘llanmalar va zamonaviy dizayn
              g‘oyalari.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Quick Links</p>
            <div className="flex flex-col gap-1.5 text-slate-500">
              <Link to="/" className="hover:text-indigo-600">
                Home
              </Link>
              <Link to="/posts" className="hover:text-indigo-600">
                Posts
              </Link>
              <Link to="/auth" className="hover:text-indigo-600">
                Login
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <p className="font-semibold text-slate-900">Connect</p>
            <div className="flex gap-3 text-slate-500">
              <a href="#" className="hover:text-indigo-600">
                Telegram
              </a>
              <a href="#" className="hover:text-indigo-600">
                GitHub
              </a>
              <a href="#" className="hover:text-indigo-600">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-200/70 py-4 text-center text-xs text-slate-400">
          © 2026 Blogify. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default PublicLayout;
