import { BarLoader, ClipLoader, ScaleLoader } from "react-spinners";

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <div>
      <div className="bg-primary/20 fixed top-0 left-0 z-40 h-svh w-svw backdrop-blur-xl"></div>
      <div className="fixed top-0 left-0 z-50 flex h-svh w-svw items-center justify-center">
        <ScaleLoader />
      </div>
    </div>
  );
}
