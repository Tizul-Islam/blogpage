import React from "react";
import Link from "next/link";
import Image from "next/image";
export const recentPosts = [
  {
    id: 1,
    title: "Building Modern Web Apps with Next.js",
    excerpt:
      "Learn how to create fast, SEO-friendly, and scalable web applications using Next.js and React.",
    slug: "building-modern-web-apps-with-nextjs",
    image: "/image/chris-ried-ieic5Tq8YMk-unsplash.jpg",
    date: "2024-06-15",
  },
  {
    id: 2,
    title: "Why React is Still the King of Frontend",
    excerpt:
      "A deep dive into why React remains the most popular frontend library in 2025.",
    slug: "why-react-is-still-king-of-frontend",
    image: "/image/mohammad-rahmani-oXlXu2qukGE-unsplash.jpg",
    date: "2024-06-15",
  },
  {
    id: 3,
    title: "Tailwind CSS Tips for Clean UI Design",
    excerpt:
      "Practical Tailwind CSS tips to build clean, responsive, and modern user interfaces.",
    slug: "tailwind-css-tips-for-clean-ui",
    image: "/image/tim-mossholder-DZcZ4Kskq6U-unsplash.jpg",
    date: "2024-06-15",
  },
];

function Post() {
  return (
    <div className="space-y-2 mb-10">
      <h2 className="text-white text-xlw sm:text-2xl md:text-3xl font-semibold">
        React Post
      </h2>
      {/*recent post card*/}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {}
        {recentPosts.map((post) => {
          return (
            <div
              key={post.id}
              className="group rounded-xl overflow-hidden bg-[#0B0B0B] border-white/10 transistion-all duration-300 hover:-translate-y-1 hover:border-white/20"
            >
              {/*image*/}

              <div className="relative w-full h-48 md:h-60 lg:h-72">
                <Image
                  src={post.image}
                  alt={post.title}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  fill
                ></Image>

                <div className="absolute inset-0 bg-black/30"></div>
              </div>

              {/*content*/}
              <div className="p-5 space-3">
                <time className="text-xs text-gray-400">{post.date}</time>

                <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-indigo-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
                <Link
                  href={`/articles/${post.slug}`}
                  className="text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Read More
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Post;
