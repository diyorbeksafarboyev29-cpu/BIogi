import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function loginUser(body) {
    try {
      setError("");
      setLoading(true);

      const res = await fetch(
        "https://blogify-oquvchi.vercel.app/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(body),
        },
      );

      const data = await res.json();

      if (!res.ok || !data?.token) {
        throw new Error(data?.message || "Login yoki parol noto‘g‘ri");
      }

      localStorage.setItem("token", data.token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message || "Loginda muammo");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);

    const login = formData.get("login")?.toString().trim();
    const password = formData.get("password")?.toString().trim();

    // 1. Login va parol kiritilmagan bo'lsa /admin ga o'tkazmaydi
    if (!login || !password) {
      setError("Login va parolni kiriting");
      return;
    }

    loginUser({ login, password });
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
      {/* Left: Form */}
      <div className="flex flex-col justify-between p-6 sm:p-10 lg:p-12">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold tracking-tight text-indigo-600"
          >
            Blogify
          </Link>
          <Link
            to="/"
            className="text-sm text-slate-500 hover:text-indigo-600 transition"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="w-full max-w-md mx-auto py-10">
          <form
            onSubmit={handleSubmit}
            className="bg-white border border-slate-200/90 rounded-2xl p-7 sm:p-8 shadow-[0_10px_30px_rgba(15,23,42,0.06)] space-y-5"
          >
            <div className="space-y-1">
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Welcome Back
              </h1>
              <p className="text-sm text-slate-500">
                Sign in to access the Blogify admin panel.
              </p>
            </div>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-slate-700">Login</span>
              <input
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                type="text"
                name="login"
                placeholder="Enter your login"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-sm font-medium text-slate-700">
                Password
              </span>
              <input
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 text-slate-900 placeholder-slate-400 border border-slate-200 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition"
                type="password"
                name="password"
                placeholder="Enter password (e.g. admin123)"
              />
            </label>

            {error && (
              <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-sm text-rose-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-500 disabled:opacity-60 transition shadow-sm"
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
        </div>

        <p className="text-xs text-center text-slate-400">
          Protected area for Blogify authors
        </p>
      </div>

      {/* Right: Promo panel */}
      <div className="hidden lg:flex items-center justify-center p-12 bg-gradient-to-br from-indigo-50 via-purple-50 to-indigo-100">
        <div className="max-w-md w-full text-center space-y-6">
          <div className="rounded-3xl p-6 bg-gradient-to-br from-indigo-500 via-purple-500 to-indigo-600 shadow-xl">
            <svg
              viewBox="0 0 360 220"
              className="w-full h-52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 175C75 110 140 195 215 135C275 88 315 115 345 95V210H20V175Z"
                fill="white"
                fillOpacity="0.2"
              />
              <rect
                x="88"
                y="98"
                width="184"
                height="44"
                rx="22"
                fill="white"
                fillOpacity="0.92"
              />
              <rect
                x="114"
                y="114"
                width="92"
                height="12"
                rx="6"
                fill="#C7D2FE"
              />
              <rect
                x="225"
                y="54"
                width="54"
                height="62"
                rx="12"
                fill="#7C3AED"
                stroke="#DDD6FE"
                strokeWidth="2"
              />
              <path
                d="M241 75V67C241 60.9 245.9 56 252 56C258.1 56 263 60.9 263 67V75"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="252" cy="92" r="5" fill="#EDE9FE" />
            </svg>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">
              Start Your Journey
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Manage your articles, organize categories, and publish stories in
              one clean workspace.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
