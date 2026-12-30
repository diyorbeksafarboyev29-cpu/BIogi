import React, { useState } from "react";
import { Link } from "react-router-dom";

const POSTS = [
  {
    id: 1,
    category: "Technology",
    date: "May 18, 2026",
    title: "The Future of Web Development",
    desc: "Explore modern frontend tools, React patterns, and fast build workflows.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    category: "Productivity",
    date: "May 14, 2026",
    title: "Mastering Productivity",
    desc: "Simple daily habits to stay focused and ship better projects faster.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    category: "Design",
    date: "May 10, 2026",
    title: "Design Principles That Matter",
    desc: "Color contrast, spacing, and visual hierarchy for clean interfaces.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    category: "Technology",
    date: "May 06, 2026",
    title: "Building Scalable Applications",
    desc: "How to structure folders, layouts, and protected routes in React.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    category: "Productivity",
    date: "May 02, 2026",
    title: "The Art of Remote Work",
    desc: "Setting up a calm workspace and managing deep-work blocks.",
    image:
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    category: "Design",
    date: "Apr 28, 2026",
    title: "Color Theory in Digital Design",
    desc: "Choosing vibrant gradients and accessible palettes for modern UI.",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=900&q=80",
  },
];

const CATEGORIES = ["All", "Technology", "Productivity", "Design"];

function Posts() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = POSTS.filter((post) => {
    const matchCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.desc.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      {/* Hero & Search */}
      <section className="bg-gradient-to-b from-indigo-50 via-purple-50/40 to-white py-16 px-6 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
            Explore Our Posts
          </h1>
          <p className="text-slate-500 text-sm md:text-base">
            Discover amazing content from talented writers across various topics
          </p>

          <div className="pt-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="w-full max-w-md px-4 py-3 rounded-xl bg-white border border-slate-200 shadow-sm text-sm focus:outline-none focus:border-indigo-500 transition"
            />
          </div>
        </div>
      </section>

      {/* Categories & Cards */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-600/90 text-white backdrop-blur-sm">
                  {post.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-slate-400 mb-2">{post.date}</p>
                <h2 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-indigo-600 transition">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-500 mb-4 flex-1">
                  {post.desc}
                </p>

                <Link
                  to={`/post/${post.id}`}
                  className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Posts;
