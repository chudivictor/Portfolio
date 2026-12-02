"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { navigation, site } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

type Variant = "light" | "dark";

const palette = {
  light: { name: "text-[#292d3a]", role: "text-[#5264ac]", label: "text-[#969bac]", link: "text-[#535a6f]" },
  dark: { name: "text-dark-text", role: "text-dark-text-muted", label: "text-[#bfc2cd]", link: "text-dark-text" },
} as const;

export default function Header({
  variant = "light",
  logoOnly = false,
  className = "",
}: {
  variant?: Variant;
  /** Compact form used on About's mobile layout — mark only, no wordmark. */
  logoOnly?: boolean;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const c = palette[variant];

  return (
    <>
      <header
        className={`flex items-center justify-between px-6 pt-9 lg:px-20 lg:pt-10 w-full ${
          logoOnly ? "[&>a:first-child]:opacity-100" : ""
        } ${className}`}
      >
        <Link href="/" className="flex items-center gap-3 lg:gap-6 hover:opacity-80 transition-opacity">
          <div className="relative size-12 rounded-full overflow-hidden border border-black">
            <Image src="/assets/logo.png" alt={site.name} fill className="object-cover" />
          </div>
          {!logoOnly && (
            <div className="flex flex-col gap-1">
              <p className={`${font} text-base font-normal leading-6 ${c.name}`}>{site.name}</p>
              <p className={`${font} text-sm font-light leading-5 ${c.role}`}>{site.title}</p>
            </div>
          )}
        </Link>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden flex items-center justify-center size-11 rounded-full border shadow-sm ${
            variant === "dark" ? "bg-white/10 border-white/10" : "bg-white border-border"
          }`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d={open ? "M6 6l12 12M18 6L6 18" : "M4 6h16M4 12h16M4 18h16"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="hidden lg:flex items-center gap-16">
          <div className="flex flex-col gap-1">
            <p className={`${font} text-sm font-light leading-5 ${c.label}`}>Navigation</p>
            <p className={`${font} text-base font-normal leading-6 ${c.link} flex gap-1`}>
              {navigation.map((item) => (
                <Link key={item.href} href={item.href} className="nav-link">
                  <span data-text={item.dataText ?? item.label}>{item.label}</span>
                </Link>
              ))}
            </p>
          </div>

          <div className="flex flex-col gap-1">
            <p className={`${font} text-sm font-light leading-5 ${c.label}`}>Status</p>
            <div className="flex items-center gap-2">
              <StatusDot size={3} />
              <p className={`${font} text-base font-normal leading-6 ${c.link}`}>Available</p>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <p className={`${font} text-sm font-light leading-5 ${c.label}`}>Next step?</p>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className={`nav-link ${font} text-base font-normal leading-6 ${c.link}`}
            >
              <span data-text="Book an intro call">Book an intro call</span>
            </a>
          </div>
        </div>
      </header>

      {open && (
        <div className="lg:hidden px-6 pt-6 relative z-20 animate-[fadeInUp_0.3s_ease-out]">
          <nav className="flex flex-col gap-4 rounded-xl border border-border bg-white px-5 py-5 shadow-sm">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`${font} text-base font-normal leading-6 text-[#535a6f]`}
              >
                {item.label.replace(/,$/, "")}
              </Link>
            ))}
            <div className="h-px w-full bg-border" />
            <div className="flex items-center gap-2">
              <StatusDot size={3} />
              <p className={`${font} text-base font-normal leading-6 text-[#535a6f]`}>Available</p>
            </div>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className={`${font} text-base font-normal leading-6 text-[#535a6f]`}
            >
              Book an intro call
            </a>
          </nav>
        </div>
      )}
    </>
  );
}

export function StatusDot({ size }: { size: 2 | 3 }) {
  const cls = size === 3 ? "h-3 w-3" : "h-2 w-2";
  return (
    <span className={`relative flex ${cls}`}>
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
      <span className={`relative inline-flex rounded-full ${cls} bg-green-500`} />
    </span>
  );
}
