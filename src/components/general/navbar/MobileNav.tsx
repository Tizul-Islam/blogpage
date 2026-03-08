import Link from "next/link";
import { navbarLinks } from "./Navbar";

interface MobileNavProps {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

function MobileNav({ menuOpen, setMenuOpen }: MobileNavProps) {
  return (
    <div className="md:hidden">
      {/* Backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
      />

      {/* Slide-in Menu */}
      <div
        className={`fixed top-18 right-0 bottom-0 z-50 h-[80vh] w-full  flex flex-col items-center justify-center gap-10 bg-secondary-background/80 backdrop-blur-xl border-t border-white/10 transition-transform duration-500 ease-in-out ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="flex flex-col gap-6 p-6 pt-20">
          {navbarLinks.map((link) => {
            return ( 
              <li key={link.href}>
                <Link
                  onClick={() => setMenuOpen(false)}
                  href={link.href}
                  className="text-lg font-semibold tracking-wide text-gray-300 hover:text-indigo-400 transition-colors"
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default MobileNav;
