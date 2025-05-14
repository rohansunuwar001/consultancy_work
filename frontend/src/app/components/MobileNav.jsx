"use client";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigationItems } from "../data/navigation";
import Link from "next/link";
import { NavigationMenu } from "./MobileNavMenu";
import { useAppContext } from "../context/AppContext";

function MobileNav() {
  const { isNavOpen, setIsNavOpen } = useAppContext();

  return (
    <div>
      <div className="flex h-[42px] items-center justify-between px-[2em]">
        <Link href="/" className="font-semibold">
          Univer Quest
        </Link>
        <button onClick={() => setIsNavOpen(!isNavOpen)}>
          <Menu className="text-primary cursor-pointer" />
        </button>
      </div>

      <div
        className={`fixed top-0 right-0 z-50 h-screen overscroll-contain bg-amber-500 transition-all duration-300 ease-in-out ${
          isNavOpen
            ? "w-[40vw] translate-x-0 opacity-100"
            : "w-0 translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col p-4">
          <div className="mb-6 flex items-center justify-between">
            <Link href="/" className="text-lg text-[.625rem] font-bold">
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
          className="fixed top-0 right-0 left-0 z-40 h-screen bg-black/50"
          onClick={() => setIsNavOpen(false)}
        />
      )}
    </div>
  );
}

export default MobileNav;
