"use client";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { ChevronUp } from "lucide-react";

export default function BackToTop() {
  const { isVisible, scrollToTop } = useScrollToTop();

  return (
    isVisible && (
      <button
        onClick={scrollToTop}
        className="bg-primary hover:bg-primary/80 fixed right-4 bottom-8 z-50 rounded-full p-3 text-white shadow-lg transition-all sm:right-8"
      >
        <ChevronUp className="size-10" />
      </button>
    )
  );
}
