import Containts from "@/layouts/Containts";
import Image from "next/image";
import Link from "next/link";
import { recentPosts } from "@/components/home/Post";

function articlespage() {
  return (
    <Containts>
      <div className="space-y-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl text-white font-semibold ">
          All Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {}
          {recentPosts.map((posts) => {
            return (
              <div
                key={posts.id}
                className="group rounded-xl overflow-hidden bg-[#0B0B0B] border-white/10 transistion-all duration-300 hover:-translate-y-1 hover:border-white/20"
              >
                {/*image*/}

                <div className="relative w-full h-48 md:h-60 lg:h-72">
                  <Image
                    src={posts.image}
                    alt={posts.title}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    fill
                  ></Image>

                  <div className="absolute inset-0 bg-black/30"></div>
                </div>

                {/*content*/}
                <div className="p-5 space-3">
                  <time className="text-xs text-gray-400">{posts.date}</time>

                  <h3 className="text-lg font-semibold text-white leading-snug group-hover:text-indigo-400 transition-colors">
                    {posts.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">
                    {posts.excerpt}
                  </p>
                  <Link
                    href={`/articles/${posts.slug}`}
                    className="text-indigo-400 hover:text-indigo-300 transition-colors"
                  >
                    Read More
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-center mt-10">
          <button className="px-8 py-3 rounded-full bg-secondary-background text-gray-300 text-sm font-medium border border-white/10 hover:border-white/20 hover:text-white transition-all duration-3000 cursor-pointer">
            Load more aritcles
          </button>
        </div>
      </div>
    </Containts>
  );
}

export default articlespage;
