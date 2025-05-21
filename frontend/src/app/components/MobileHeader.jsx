"use client";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { NavigationMenu } from "./MobileNavMenu";
import { useAppContext } from "../context/AppContext";
import { navigationItems } from "../data/navigation";
import { useEffect } from "react";

function MobileHeader() {
  const { isNavOpen, setIsNavOpen } = useAppContext();

  // Disable/enable body scrolling based on nav open state
  useEffect(() => {
    if (isNavOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isNavOpen]);

  return (
    <header className="sticky top-0 z-[500] sm:hidden">
      <div className="flex h-[4rem] items-center justify-between bg-white/80 px-[1em] shadow-md backdrop-blur-2xl">
        <Link href="/" className="text-[1.5rem] font-semibold">
          Univer Quest
        </Link>
        <button onClick={() => setIsNavOpen(!isNavOpen)}>
          <Menu className="text-primary cursor-pointer" />
        </button>
      </div>

      <div
        className={`fixed top-0 right-0 z-50 h-screen overscroll-contain bg-white transition-all duration-300 ease-in-out ${
          isNavOpen
            ? "w-[80vw] translate-x-0 opacity-100"
            : "w-0 translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4">
          {" "}
          {/* Add overflow-y-auto here */}
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="text-lg text-[1rem] font-bold">
              UniverQuest
            </Link>
            <button onClick={() => setIsNavOpen(!isNavOpen)}>
              <X className="cursor-pointer" />
            </button>
          </div>
          <nav className="flex-1">
            <NavigationMenu items={navigationItems} />
          </nav>
        </div>
      </div>

      {isNavOpen && (
        <div
          className="fixed top-0 right-0 left-0 z-40 h-screen bg-black/50 backdrop-blur-xl"
          onClick={() => setIsNavOpen(false)}
        />
      )}
    </header>
  );
}

export default MobileHeader;
