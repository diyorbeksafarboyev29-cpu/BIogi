import React from "react";
import { Link, useNavigate } from "react-router-dom";

const STATS = [
  { label: "Total Posts", value: "24", badge: "+12%" },
  { label: "Categories", value: "6", badge: "+2" },
  { label: "Total Views", value: "12.5K", badge: "+23%" },
  { label: "Active Users", value: "1.2K", badge: "+8%" },
];

const RECENT_POSTS = [
  {
    id: 1,
    title: "The Future of Web Development",
    category: "Technology",
    date: "2025-11-20",
    status: "Published",
  },
  {
    id: 2,
    title: "Mastering Productivity",
    category: "Productivity",
    date: "2025-11-18",
    status: "Published",
  },
  {
    id: 3,
    title: "Design Principles That Matter",
    category: "Design",
    date: "2025-11-15",
    status: "Draft",
  },
  {
    id: 4,
    title: "Building Scalable Applications",
    category: "Technology",
    date: "2025-11-12",
    status: "Published",
  },
];

function Dashboard() {
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    navigate("/auth", { replace: true });
  }

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Sidebar */}
      <div className="w-60 bg-white border-r border-slate-200 flex flex-col justify-between p-5">
        <div className="space-y-6">
          <div>
            <p className="text-xl font-bold text-indigo-600">Blogify</p>
            <p className="text-xs text-slate-400">Admin Panel</p>
          </div>

          <div className="space-y-1">
            <div className="px-3 py-2 rounded-xl bg-indigo-50 text-indigo-600 text-sm font-medium">
              Dashboard
            </div>

            <Link
              to="/posts"
              className="block px-3 py-2 rounded-xl text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
            >
              Posts
            </Link>

            <div className="px-3 py-2 rounded-xl text-sm text-slate-400">
              + Create Post
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 rounded-xl text-sm text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition"
        >
          ← Logout
        </button>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6 sm:p-8 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500">
            Welcome back! Here&apos;s an overview of your blog.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-bold">
                  ▪
                </div>
                <span className="text-xs font-medium text-emerald-600">
                  {item.badge}
                </span>
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {item.value}
                </p>
                <p className="text-xs text-slate-500">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Posts */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Recent Posts
            </h2>
            <p className="text-xs text-slate-500">
              Manage and monitor your latest content
            </p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[600px] divide-y divide-slate-100 text-sm">
              <div className="grid grid-cols-5 pb-3 text-xs font-medium text-slate-400">
                <div className="col-span-2">Title</div>
                <div>Category</div>
                <div>Date</div>
                <div className="text-right">Status</div>
              </div>

              {RECENT_POSTS.map((post) => (
                <div
                  key={post.id}
                  className="grid grid-cols-5 py-3.5 items-center"
                >
                  <div className="col-span-2 font-medium text-slate-900">
                    {post.title}
                  </div>
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs bg-indigo-50 text-indigo-600">
                      {post.category}
                    </span>
                  </div>
                  <div className="text-slate-500">{post.date}</div>
                  <div className="text-right">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs ${
                        post.status === "Published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {post.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
