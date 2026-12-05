"use client";

export default function ScrollToTop() {
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="flex h-15 w-15 items-center justify-center rounded-full border border-black/10 bg-white text-[#3b4fa8] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 20V4M5 11l7-7 7 7" />
      </svg>
    </button>
  );
}
