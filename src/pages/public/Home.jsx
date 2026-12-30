import React from "react";
import { Link } from "react-router-dom";

const FEATURES = [
  {
    title: "Fast",
    desc: "Built on modern technologies for instant page loads and smooth interactions.",
    icon: "bolt",
  },
  {
    title: "Secure",
    desc: "Protected routes and token-based authentication for safe admin access.",
    icon: "shield",
  },
  {
    title: "Easy to Manage",
    desc: "Organize posts, filter categories, and publish content with ease.",
    icon: "sliders",
  },
];

const LATEST_POSTS = [
  {
    id: 1,
    category: "Technology",
    date: "May 18, 2026",
    title: "The Future of Web Development",
    desc: "Explore modern frontend tools, React patterns, and fast build workflows.",
    theme: "from-indigo-600 via-purple-600 to-fuchsia-500",
  },
  {
    id: 2,
    category: "Productivity",
    date: "May 14, 2026",
    title: "Mastering Productivity",
    desc: "Simple daily habits to stay focused and ship better projects faster.",
    theme: "from-slate-800 via-indigo-900 to-slate-700",
  },
  {
    id: 3,
    category: "Design",
    date: "May 10, 2026",
    title: "Design Principles That Matter",
    desc: "Color contrast, spacing, and visual hierarchy for clean interfaces.",
    theme: "from-pink-500 via-amber-400 to-indigo-500",
  },
];

function FeatureIcon({ type }) {
  if (type === "bolt") {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
        />
      </svg>
    );
  }
  if (type === "shield") {
    return (
      <svg
        className="w-5 h-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l7 4v5c0 5-3.5 8.5-7 9-3.5-.5-7-4-7-9V7l7-4z"
        />
      </svg>
    );
  }
  return (
    <svg
      className="w-5 h-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 6h16M4 12h16M4 18h16"
      />
      <circle cx="9" cy="6" r="2" fill="currentColor" />
      <circle cx="15" cy="12" r="2" fill="currentColor" />
      <circle cx="11" cy="18" r="2" fill="currentColor" />
    </svg>
  );
}

function Home() {
  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-r from-indigo-50 via-purple-50/80 to-indigo-50 py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
              Create, Read,
              <br />
              Inspire.
            </h1>

            <p className="text-slate-600 text-sm md:text-base max-w-md">
              Share ideas, explore thoughtful stories, and build clean digital
              experiences with Blogify.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/posts"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-500 transition"
              >
                Explore Posts
              </Link>
              <Link
                to="/auth"
                className="px-5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-sm font-medium hover:border-indigo-300 hover:text-indigo-600 transition"
              >
                Get Started
              </Link>
            </div>
          </div>

          {/* Hero SVG illustration */}
          <div className="bg-white border border-indigo-100 rounded-2xl p-4 shadow-sm">
            <svg
              viewBox="0 0 560 320"
              className="w-full h-64 md:h-72 rounded-xl"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="560" height="320" rx="16" fill="#F5F3FF" />
              <circle cx="95" cy="70" r="36" fill="#EDE9FE" />
              <circle cx="485" cy="255" r="44" fill="#E0E7FF" />

              <rect
                x="115"
                y="45"
                width="330"
                height="220"
                rx="14"
                fill="#FFFFFF"
                stroke="#DDD6FE"
                strokeWidth="2"
              />
              <rect
                x="115"
                y="45"
                width="330"
                height="32"
                rx="14"
                fill="#EEF2FF"
              />
              <circle cx="136" cy="61" r="4" fill="#818CF8" />
              <circle cx="150" cy="61" r="4" fill="#A78BFA" />
              <circle cx="164" cy="61" r="4" fill="#C4B5FD" />

              <rect
                x="138"
                y="96"
                width="130"
                height="72"
                rx="10"
                fill="#4F46E5"
              />
              <rect
                x="152"
                y="114"
                width="66"
                height="8"
                rx="4"
                fill="#C7D2FE"
              />
              <rect
                x="152"
                y="132"
                width="92"
                height="10"
                rx="5"
                fill="#FFFFFF"
              />

              <rect
                x="284"
                y="96"
                width="138"
                height="32"
                rx="8"
                fill="#F3E8FF"
              />
              <rect
                x="284"
                y="136"
                width="138"
                height="32"
                rx="8"
                fill="#EEF2FF"
              />

              <rect
                x="138"
                y="182"
                width="284"
                height="14"
                rx="7"
                fill="#E2E8F0"
              />
              <rect
                x="138"
                y="206"
                width="210"
                height="12"
                rx="6"
                fill="#F1F5F9"
              />

              <circle cx="76" cy="182" r="14" fill="#4F46E5" />
              <path
                d="M54 242C54 218 98 218 98 242V265H54V242Z"
                fill="#6366F1"
              />

              <circle cx="486" cy="176" r="14" fill="#7C3AED" />
              <path
                d="M464 238C464 214 508 214 508 238V265H464V238Z"
                fill="#8B5CF6"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Why Choose Blogify */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Why Choose Blogify?
          </h2>
          <p className="text-sm text-slate-500">
            Built on modern technologies for speed, security, and simplicity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURES.map((item) => (
            <div
              key={item.title}
              className="bg-white border border-slate-200/80 rounded-2xl p-7 shadow-[0_4px_20px_rgba(15,23,42,0.04)] hover:border-indigo-200 transition space-y-4"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <FeatureIcon type={item.icon} />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Posts */}
      <div className="max-w-6xl mx-auto px-6 pb-16 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Latest Posts</h2>
          <Link
            to="/posts"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {LATEST_POSTS.map((post) => (
            <div
              key={post.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div
                className={`relative h-48 bg-gradient-to-br ${post.theme} flex items-end p-4`}
              >
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 text-indigo-700">
                  {post.category}
                </span>
                <div className="w-full h-24 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25" />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-slate-400 mb-2">{post.date}</p>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-500 mb-4 flex-1">
                  {post.desc}
                </p>
                <Link
                  to={`/post/${post.id}`}
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Read more →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
