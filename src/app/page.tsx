import Post from "@/components/home/Post";
import Containts from "@/layouts/Containts";
import Image from "next/image";
import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
export default function Home() {
  return (
    <Containts>
      <div className="py-12 lg:py-24 max-w-full mx-auto px-6">
        <h1 className="text-3xl lg:text-5xl xl:text-7xl text-center text-gray-200 tracking-wide leading-snug lg:leading-tight xl:leading-tight mb-12">
          <span className="font-bold">Welcome to TechBlog!</span> <br />{" "}
          Discover Stories and Creative Ideas
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative w-full flex justify-center lg:justify-end">
            <Image
              src="/image/2150010125.jpg"
              alt="Hero Image"
              width={600}
              height={600}
              className="rounded-lg shadow-xl"
            />
            <div className="absolute -inset-4 bg-indigo-500/10 blur-3xl -z-10"></div>
          </div>

          {/* Content */}
          <div className="max-w-full lg:max-w-lg text-center lg:text-left">
            <span className="text-sm uppercase tracking-widest text-indigo-400">
              About TechBlog
            </span>
            <h3 className="mt-3 text-2xl lg:text-3xl xl:text-4xl font-semibold tracking-tight text-white">
              Simple Ways to Stay Updated with the Latest Tech Trends and
              Insights
            </h3>
            <p className="mt-6 text-gray-400 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Esse
              doloremque possimus velit quae laudantium! Eius incidunt excepturi
              reiciendis illum. Tempora itaque ea eos suscipit? Reprehenderit,
              ad? Voluptate molestias fugit laboriosam!
            </p>
            <div className="mt-10 flex justify-center lg:justify-start">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-secondary-background border border-white/10 text-gray-200 font-semibold hover:bg-white/10 transition-colors"
              >
                Learn More <LuArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Post></Post>
    </Containts>
  );
}
