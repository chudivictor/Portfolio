import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

/**
 * Wraps every page: the scrolling column sits above the fixed footer and
 * reserves the footer's height as bottom margin so it uncovers on scroll.
 * Case-study pages run on the dark ground and add two vertical hairlines.
 */
export default function SiteShell({
  children,
  theme = "light",
}: {
  children: React.ReactNode;
  /** "warm" and "white" are grounds for the long-form case studies. */
  theme?: "light" | "dark" | "warm" | "white";
}) {
  const dark = theme === "dark";
  const ground = {
    light: "bg-bg-light",
    dark: "bg-[#0c101a]",
    warm: "bg-[#fffcf5]",
    white: "bg-[#ffffff]",
  }[theme];

  return (
    <div className={`${ground} ${dark ? "relative" : ""} min-h-screen`}>
      {dark && (
        <>
          <div className="absolute top-0 left-[83.33%] w-px h-97 bg-border-dark" />
          <div className="absolute top-0 right-20 w-px h-97 bg-border-dark" />
        </>
      )}
      <div
        className={`relative z-10 mb-150 lg:mb-162.5 ${ground}`}
      >
        {children}
      </div>
      <Footer />
      <BackToTop />
    </div>
  );
}
