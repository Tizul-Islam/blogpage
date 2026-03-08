"use client";
import Link from "next/link";
import Logo from "./Logo";
import { LuMenu, LuNotebookPen, LuSearch, LuX } from "react-icons/lu";
import MobileNav from "./MobileNav";
import { useModalStore } from "@/store/useModalstore";
export const navbarLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Articles", href: "/articles" },
  { name: "Contact", href: "/contact" },
];

interface MobileNavProps {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ menuOpen, setMenuOpen }: MobileNavProps) {

  const { openSignIn, openSearch } = useModalStore();
  return (
    <nav className="h-18 fixed top-0 left-0 z-50 backdrop-blur-md backdrop-saturate-50 w-full ">
      <div className="flex items-center justify-between h-full w-[90%] mx-auto">
        {/* logo*/}
        <Logo />

        {/*navlink*/}
        <ul className="flex items-center gap-3 md:gap-6 text-gray-400 font-semibold">
          {navbarLinks.map((link) => {
            return (
              <li
                key={link.name}
                className="hidden md:block hover:text-primary cursor-pointer"
              >
                <Link href={link.href}>{link.name}</Link>
              </li>
            );
          })}
          <li
            onClick={openSearch}
            className="cursor-pointer flex items-center gap-1 "
          >
            <LuSearch size={25} />
            <span className="hidden md:block">Search</span>
          </li>
          <li>
            <Link
              href="/write"
              className="cursor-pointer flex items-center gap-1 "
            >
              <LuNotebookPen size={20} />
              <span className="hidden md:block">Write</span>
            </Link>
          </li>

          <li
            onClick={openSignIn}
            className="bg-primary text-gray-200 px-3 lg:px-5 py-1 rounded-full cursor-pointer"
          >
            Login
          </li>

          <li
            className="cursor-pointer md:hidden z-80"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <LuX size={25} /> : <LuMenu size={25} />}
          </li>
        </ul>
      </div>
      <MobileNav menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    </nav>
  );
}
