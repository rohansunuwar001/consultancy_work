import { BarLoader, ClipLoader, ScaleLoader } from "react-spinners";

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div className="relative z-[1000]">
      <div className="fixed top-0 left-0 h-svh w-svw bg-white/20 backdrop-blur-lg"></div>
      <div className="fixed top-0 left-0 flex h-svh w-svw items-center justify-center">
        <ScaleLoader color="#FB5607" />
      </div>
    </div>
  );
}
