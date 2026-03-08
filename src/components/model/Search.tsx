"use client";

import { useModalStore } from "@/store/useModalstore";
import Modal from "./Modal";

const results = [
  {
    id: 1,
    title: "How to learn NextJS in 2024",
    slug: "building-modern-web-apps-with-nextjs",
  },

  {
    id: 2,
    title: "Why React is Still the King of Frontend",
    slug: "why-react-is-still-king-of-frontend",
  },
];

export default function Search() {
  const { isSearchOpen, closeSearch } = useModalStore();
  return (
    <Modal onClose={closeSearch} isOpen={isSearchOpen}>
      <div className="space-y-4">
        <input
          type="text"
          placeholder="Search articles"
          autoFocus
          className="w-full p-4 rounded-xl bg-black/40 border border-white/10 text-white text-lg outline-none focus:border-indigo-500"
        />
      </div>

      <div className="max-h-80 overflow-y-auto rounded-xl border border-white/10 divide-y divide-white/10">
        {results.map((result) => {
          return (
            <button
              key={result.id}
              className="w-full text-left px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-white"
            ></button>
          );
        })}
      </div>
    </Modal>
  );
}
