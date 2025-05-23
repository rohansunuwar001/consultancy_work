import Buttons from "@/components/common/ButtonHoverOrange";
import { navigationItems } from "../data/navigation";
import NavMenu from "./NavMenu";
import Link from "next/link";

function DesktopHeader() {
  return (
    <header className="z-[1000] mx-auto hidden h-[4.25em] max-w-[1900px] grid-cols-12 bg-white/60 shadow-md backdrop-blur-xl sm:sticky sm:top-0 sm:grid">
      {/* Added background and shadow */}
      <div className="z-50 col-span-1 flex cursor-pointer items-center justify-center text-[1rem] font-semibold sm:col-span-2 lg:text-[1.5rem]">
        <Link href="/">UniverQuest</Link>
      </div>
      {/* Centered logo */}
      <div className="flex items-center justify-around sm:col-span-8">
        {/* Adjusted navigation layout */}
        <nav className="col-span-10 flex h-full flex-1 items-center justify-around p-0">
          {/* Distribute main items */}
          <NavMenu items={navigationItems} image={false} />
        </nav>
      </div>
      <div className="z-50 col-span-1 flex items-center justify-center sm:col-span-2">
        <Link href="/joinus" >
        <Buttons text="JOIN US" />
        </Link>
      </div>
    </header>
  );
}

export default DesktopHeader;
