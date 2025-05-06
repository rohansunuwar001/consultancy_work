import Hero from "@/components/home/Hero";
import SearchDestination from "@/components/home/SearchDestination";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline text-center">Navbar</h1>
      <Hero />
      <SearchDestination />
    </div>
  );
}
