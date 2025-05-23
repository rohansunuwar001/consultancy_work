import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { navigationItems } from "./../../app/data/navigation";

const SearchDestination = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const allDestinations = useMemo(() => {
    const studyAbroadItem = navigationItems.find(
      (item) => item.label === "Study Abroad",
    );
    return studyAbroadItem?.children || [];
  }, []);

  const filteredDestinations = useMemo(() => {
    if (!query) return [];
    return allDestinations.filter((destination) =>
      destination.label.toLowerCase().includes(query.toLowerCase()),
    );
  }, [query, allDestinations]);

  const handleDestinationClick = (href) => {
    router.push(href);
    setQuery("");
  };

  const clearSearch = () => {
    setQuery("");
    // Maintain focus after clearing
    document.querySelector("input[type='text']")?.focus();
  };

  return (
    <div className="relative mt-8 mb-8 flex w-full items-center justify-center px-4 md:px-8">
      <div className="relative flex w-full max-w-[500px] items-center gap-3">
        <img
          src="/home/air-shipping.png"
          alt="shipping"
          className="max-sm:size-[28px]"
        />
        <div className="relative w-full">
          <div className="relative">
            <input
              type="text"
              placeholder="Search destination"
              className={`text-md w-full rounded-lg border p-2 pr-8 transition-all duration-300 outline-none md:p-2.5 ${
                isFocused
                  ? "border-primary ring-primary/20 shadow-md ring-2"
                  : "border-gray-300 hover:border-gray-400"
              }`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            />
            {query && (
              <button
                onClick={clearSearch}
                className="absolute top-1/2 right-2 -translate-y-1/2 transform text-gray-400 hover:text-gray-600 focus:outline-none"
                aria-label="Clear search"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            )}
          </div>
          {isFocused && filteredDestinations.length > 0 && (
            <div className="scrollbar-custom absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-lg bg-white shadow-xl">
              <div className="py-1">
                {filteredDestinations.map((destination) => (
                  <div
                    key={destination.href}
                    className="flex cursor-pointer items-center gap-3 px-4 py-2.5 hover:bg-gray-50"
                    onClick={() => handleDestinationClick(destination.href)}
                  >
                    {destination.image && (
                      <img
                        src={destination.image}
                        alt={destination.label}
                        className="h-5 w-7 object-contain"
                      />
                    )}
                    <span className="ml-2 text-sm text-gray-700">
                      {destination.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .scrollbar-custom::-webkit-scrollbar {
          width: 5px;
        }
        .scrollbar-custom::-webkit-scrollbar-track {
          background: #f8fafc;
          border-radius: 3px;
        }
        .scrollbar-custom::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 3px;
        }
        .scrollbar-custom::-webkit-scrollbar-thumb:hover {
          background: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default SearchDestination;
