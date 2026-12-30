import React from "react";
import { Link, useParams } from "react-router-dom";

const POSTS = [
  {
    id: 1,
    category: "Technology",
    date: "May 18, 2026",
    title: "The Future of Web Development",
    desc: "Explore modern frontend tools, React patterns, and fast build workflows.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    body: "React, Vite va zamonaviy UI vositalari tezkor ilovalar yaratishga yordam beradi. Kodni sodda saqlash, layoutlarni ajratish va himoyalangan routelarni to‘g‘ri sozlash loyihani oson boshqarishga xizmat qiladi.",
  },
  {
    id: 2,
    category: "Productivity",
    date: "May 14, 2026",
    title: "Mastering Productivity",
    desc: "Simple daily habits to stay focused and ship better projects faster.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
    body: "Har kuni bitta asosiy vazifaga e’tibor qaratish va chalg‘ituvchi narsalarni kamaytirish natijani tez oshiradi.",
  },
  {
    id: 3,
    category: "Design",
    date: "May 10, 2026",
    title: "Design Principles That Matter",
    desc: "Color contrast, spacing, and visual hierarchy for clean interfaces.",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1200&q=80",
    body: "To‘g‘ri masofa, kontrast va tipografiya foydalanuvchiga sahifani tez tushunishga yordam beradi.",
  },
  {
    id: 4,
    category: "Technology",
    date: "May 06, 2026",
    title: "Building Scalable Applications",
    desc: "How to structure folders, layouts, and protected routes in React.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
    body: "Papkalar tartibli bo‘lsa, komponentlarni qayta ishlatish va yangi sahifa qo‘shish ancha osonlashadi.",
  },
  {
    id: 5,
    category: "Productivity",
    date: "May 02, 2026",
    title: "The Art of Remote Work",
    desc: "Setting up a calm workspace and managing deep-work blocks.",
    image:
      "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80",
    body: "Masofaviy ishlashda aniq reja va tanaffuslar charchoqni kamaytiradi.",
  },
  {
    id: 6,
    category: "Design",
    date: "Apr 28, 2026",
    title: "Color Theory in Digital Design",
    desc: "Choosing vibrant gradients and accessible palettes for modern UI.",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1200&q=80",
    body: "Asosiy rang va qo‘shimcha ranglarni me’yorida ishlatish interfeysni chiroyli va o‘qishli qiladi.",
  },
];

function Postdetail() {
  const { id } = useParams();
  const post = POSTS.find((p) => String(p.id) === String(id)) || POSTS[0];
  const related = POSTS.filter((p) => p.id !== post.id).slice(0, 2);

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 space-y-6">
      <Link to="/posts" className="text-sm text-indigo-600 hover:underline">
        ← Back to Posts
      </Link>

      <div className="space-y-2">
        <span className="text-xs font-medium text-indigo-600">
          {post.category}
        </span>
        <h1 className="text-3xl font-bold text-slate-900">{post.title}</h1>
        <p className="text-xs text-slate-400">{post.date}</p>
      </div>

      <img
        src={post.image}
        alt={post.title}
        className="w-full h-80 object-cover rounded-2xl border border-slate-200"
      />

      <p className="text-slate-700 leading-relaxed">{post.body}</p>

      <div className="pt-8 border-t border-slate-200 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Related Posts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {related.map((item) => (
            <Link
              key={item.id}
              to={`/post/${item.id}`}
              className="border border-slate-200 rounded-xl p-3 hover:border-indigo-400 transition"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-32 object-cover rounded-lg mb-2"
              />
              <p className="font-semibold text-sm text-slate-900">
                {item.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Postdetail;
