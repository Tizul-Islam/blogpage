import Containts from "@/layouts/Containts";
import Image from "next/image";
import { recentPosts } from "@/components/home/Post";
import Link from "next/link";
import { LuPen, LuTrash } from "react-icons/lu";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const post = recentPosts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Containts>
        <div className="text-center py-20"></div>
      </Containts>
    );
  }

  return (
    <Containts>
      <article className="max-w-3xl mx-auto py-20 px-6">
        {/*aricles header*/}
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white ">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-400">
            <time className="text-gray-400">{post.date}</time>
          </div>
        </header>

        <div className="relative w-full h-96 mb-8 rounded-lg overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
        {/*articles content*/}
        <div className="max-w-none text-gray-400 leading-relaxed tracking-wide">
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quibusdam
            perspiciatis omnis temporibus autem. Dolores eaque accusantium
            suscipit? Tempora quod eaque, quam, quis doloribus nesciunt ex
            voluptatem ipsum vel nisi corporis?
          </p>
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius,
            repellendus dolor facere omnis accusantium explicabo vel tenetur
            odit! Rerum, temporibus! Odit porro magnam recusandae eum tempore
            id, nobis cumque pariatur?
          </p>
          <p className="mb-6">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius,
            repellendus dolor facere omnis accusantium explicabo vel tenetur
            odit! Rerum, temporibus! Odit porro magnam recusandae eum tempore
            id, nobis cumque pariatur?
          </p>
        </div>

        <div className="border-t borde-white/10 my-16"></div>

        <div className="flex items-center justify-end gap-2 mt-10">
          <Link
            href="#"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-secondary-background text-gray-300 text-sm font-medium border border-white/10 hover:border-white/20 hover:text-white transition-all duration-300 cursor-pointer"
          >
            <LuPen size={20} />
            <span>Edit</span>
          </Link>
           <button
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-red-400 border border-red-400/20 hover:border-red-400/40 hover:bg-red-400/10  transition-cursor-pointer disabled:cursor-not-allowed"
          >
            <LuTrash size={20} />
            <span>Delete</span>
          </button>
        </div>

        <div className="mt-16">
          <Link href="/articles" className="text-indigo-400 hover:text-indigo-300 transition-colors">--Back to all articles</Link>
        </div>
      </article>
    </Containts>
  );
}

export async function generateStaticParams() {
  return recentPosts.map((post) => ({
    slug: post.slug,
  }));
}
