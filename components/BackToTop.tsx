"use client";

import Image from "next/image";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed lg:right-20 bottom-10 right-8 bg-white border-[0.5px] border-[#E2E5F2] rounded-full w-12 h-12 flex items-center justify-center hover:bg-gray-50 transition-all cursor-pointer duration-300"
      aria-label="Back to top"
    >
      <Image src="/assets/arrow.svg" alt="" width={24} height={24} className="-rotate-90" />
    </button>
  );
}
