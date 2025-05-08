"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigationItems } from "../data/navigation";
import Link from "next/link";
import { NavigationMenu } from "./MobileNavMenu";

function MobileNav() {
  const [isNavOpen, setIsNavOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-center h-[42px] px-[2em] border-b-2">
        <Link href="/" className="font-semibold">
          Univer Quest
        </Link>
        <button onClick={() => setIsNavOpen(!isNavOpen)}>
          <Menu className="text-primary cursor-pointer" />
        </button>
      </div>

      <div
        className={`fixed top-0 right-0 bottom-0 z-50 bg-amber-500 transition-all duration-300 ease-in-out  ${
          isNavOpen
            ? "translate-x-0 w-[40vw] opacity-100"
            : "translate-x-full w-0 opacity-0"
        }`}
      >
        <div className="p-4 flex flex-col h-full">
          <div className="flex justify-between items-center mb-6">
            <Link href="/" className="text-lg font-bold text-[.625rem]">
              UniverQuest
            </Link>
            <button onClick={() => setIsNavOpen(!isNavOpen)}>
              <X className="cursor-pointer" />
            </button>
          </div>
          <nav className="flex-1">
            <NavigationMenu
              setIsNavOpen={setIsNavOpen}
              items={navigationItems}
            />
          </nav>
        </div>
      </div>

      {isNavOpen && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 bg-black/50 z-40"
          onClick={() => setIsNavOpen(false)}
        />
      )}
    </div>
  );
}

export default MobileNav;
