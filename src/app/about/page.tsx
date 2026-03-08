import Containts from "@/layouts/Containts";
import React from "react";
import Link from "next/link";
import Image from "next/image";

function articlespage() {
  return (
    <Containts>
      <div className="px-4 sm:px-12">
        <h1 className="text-3xl sm:text-4xl lg:text-5xlw font-bold text-white">
          About tech BLOG
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Aut
          recusandae quaerat iste a, labore excepturi.
        </p>
        <div className="space-y-14">
          {/*section 1*/}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <Image
              src="/image/2150010125.jpg"
              alt="About tech BLOG image"
              width={600}
              height={600}
              className="rounded-2xl object-cover"
            ></Image>
            <div className="">
              <h2 className="text-2xl font-semibold text-gray-200 mb-4">
                Why TechBlog
              </h2>
              <p className="text-gray-400 leading-relaxed">
                TechBlog is a platform dedicated to sharing the latest insights,
                tutorials, and updates in the world of technology. We aim to
                make complex tech topics accessible and engaging for everyone.
              </p>
            </div>
          </div>
          {/*section 2*/}
          <div className=" bg-secondary-background rounded-2xl p-8 border border-white/10">
            <h2 className="text-2xl font-semibold text-gray-200 mb-4">
              What We wWrite About
            </h2>

            <ul className="space-y-3 text-gray-400">
              {" "}
              <li>Morder web ttechonologies and frameword</li>
              <li>Frontend developernt with React Next.js and Tailwind CSS</li>
              <li>Bakend tools APIs and applicetion archiutecture </li>
              <li>Practical guides and insight for web developers</li>
            </ul>
          </div>

          {/*section 3*/}

          <div className="text-center">
            <h2 className="text-2xl font-semibold text-gray-200 mb-4">
              Build for developer{" "}
            </h2>

            <p className="text-gray-400 max-x-2xl mx-auto leading-relaxed mb-8">
              Whetehr you&app;re just starting out or refinig your skills
              techblog is designed to inssipire better code ,bettter design and
              detter thinking
            </p>

            <Link
              href="/articles"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 transition-colors text-white font-semibold"
            >
              Explore Articles
            </Link>
          </div>
        </div>

      
      </div>
    </Containts>
  );
}

export default articlespage;
