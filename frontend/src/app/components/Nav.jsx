import Buttons from "@/components/common/Buttons";
import { navigationItems } from "../data/navigation";
import NavMenu from "./NavMenu";

function Nav() {
  return (
    <div className="mx-auto grid h-[4.25em] max-w-[1900px] grid-cols-12 bg-white/80 shadow-md backdrop-blur-2xl">
      {/* Added background and shadow */}
      <div className="z-50 col-span-1 flex items-center justify-center text-[1rem] font-semibold sm:col-span-2 lg:text-[1.5rem]">
        UniverQuest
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
        <Buttons />
      </div>
    </div>
  );
}

export default Nav;
