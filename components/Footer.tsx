"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site, social } from "@/lib/content";
import { BookIntroCall } from "@/components/CallToAction";
import { StatusDot } from "@/components/Header";
import FooterTestimonials from "@/components/Testimonials";

const font = "font-['Helvetica_Neue',sans-serif]";

/**
 * Pinned behind the page (`-z-10`) and revealed as the main column — which
 * reserves its height with `mb-150 lg:mb-162.5` — scrolls away above it.
 */
export default function Footer() {
  const time = useLocalTime();

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-white flex flex-col gap-8 lg:gap-12 items-center py-10 px-6 lg:py-20 lg:px-20 w-screen -z-10">
      <FooterTestimonials />

      <hr className="w-full max-w-95.5 lg:max-w-338 border-t border-gray-200" />

      <div className="flex flex-col lg:flex-row items-center lg:justify-between gap-6 lg:gap-0 w-full max-w-95.5 lg:max-w-338">
        <div className="hidden lg:flex flex-col gap-1">
          <p className={`${font} text-sm font-light leading-5 text-[#969bac] flex items-center gap-1.5`}>
            Now{" "}
          </p>
          <p className={`${font} text-base font-normal leading-6 text-[#535a6f] flex items-center gap-2`}>
            <StatusDot size={2} />
            {time ? `${time} ` : ""}
            {site.timezoneLabel}{" "}
          </p>
        </div>

        <BookIntroCall size="lg" />

        <div className="flex flex-col gap-2 items-center lg:items-start">
          <p className={`${font} text-sm font-light leading-5 text-[#969bac]`}>Elsewhere</p>
          <div className="flex items-center gap-3">
            {social.map((item, i) => (
              <div key={item.label} className="flex items-center gap-3">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`nav-link ${font} text-base font-normal leading-6 text-[#535a6f]`}
                >
                  <span data-text={item.label}>{item.label}</span>
                </a>
                {i < social.length - 1 && (
                  <div className="w-0 h-6 rotate-90">
                    <Image src="/assets/line-6.svg" alt="" width={24} height={2} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="w-full max-w-95.5 lg:max-w-338 border-t border-gray-200" />

      <p className={`${font} text-sm font-light leading-5 text-[#535a6f] text-center`}>
        © {new Date().getFullYear()} All Rights Reserved.
      </p>
    </footer>
  );
}

/** Renders client-side only, so the server markup stays timezone-agnostic. */
function useLocalTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: site.timezone,
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}
