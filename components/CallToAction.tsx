import Image from "next/image";
import { site } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

/**
 * The primary "Book intro call" button. A solid panel wipes up from the bottom
 * on hover, with a hairline seam pinned to the bottom edge while it travels.
 */
export function BookIntroCall({ size = "sm" }: { size?: "sm" | "lg" }) {
  const large = size === "lg";
  return (
    <a
      href={site.calendly}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center gap-2 border border-[#e2e5f2] rounded-xl transition-colors bg-[#5264ac] lg:bg-[#eceef6] ${
        large ? "px-6 py-3.5" : "px-4 py-2.5"
      } relative overflow-hidden group`}
    >
      <div className="absolute inset-0 bg-[#5264ac] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
      <div
        className="absolute -bottom-px -left-px h-px bg-[#5264ac] z-10"
        style={{ width: large ? "213px" : "171px" }}
      />
      <div className="size-6 flex items-center justify-center relative z-10">
        <Image
          src="/assets/icon.svg"
          alt=""
          width={large ? 24 : 20}
          height={large ? 19.2 : 16}
        />
      </div>
      <span
        className={`${font} font-normal ${
          large ? "text-xl leading-[1.3]" : "text-base leading-6"
        } text-white lg:text-[#11172b] lg:group-hover:text-white relative z-10 transition-colors duration-300`}
      >
        Book intro call
      </span>
    </a>
  );
}

export function SendAnEmail() {
  return (
    <a
      href={`mailto:${site.email}`}
      className="flex items-center gap-2 border border-[#e2e5f2] rounded-xl transition-colors bg-[#f7f8fb] px-5 py-2.5 shadow-sm hover:bg-white"
    >
      <span className={`${font} text-base font-normal leading-6 text-[#11172b]`}>Send an email</span>
    </a>
  );
}

/** Button pair plus the "30 mins coffee chat" hairline note beneath it. */
export function ContactActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <div className="flex flex-row items-center gap-3 lg:gap-6">
        <BookIntroCall />
        <SendAnEmail />
      </div>
      <div className="flex items-center gap-2">
        <div className="w-5 h-0.5">
          <Image src="/assets/line-3.svg" alt="" width={20} height={2} />
        </div>
        <p className={`${font} text-sm font-light leading-5 text-[#969bac]`}>30 mins coffee chat</p>
      </div>
    </div>
  );
}
