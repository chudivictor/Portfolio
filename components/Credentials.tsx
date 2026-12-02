import Image from "next/image";
import { credentials, partners, type Partner } from "@/lib/content";
import { HeroReel } from "@/components/Hero";

const font = "font-['Helvetica_Neue',sans-serif]";

/**
 * Rule-framed band under the hero: credentials on the left, partners in the
 * middle, showreel pinned right. The two short vertical rules at 58.33% are
 * 275px lines rotated 90°, exactly as in the source.
 */
export default function Credentials() {
  return (
    <section className="relative px-6 mt-7.5 pb-7.5 lg:px-20">
      <div className="h-0 w-full animate-[fadeInUp_0.6s_ease-out_0.3s_both]">
        <Image src="/assets/line-4.svg" alt="" width={1512} height={2} className="block w-full" />
      </div>

      <VerticalRule className="-translate-x-0.5" />
      <VerticalRule className="translate-x-11.5" />

      <HeroReel />

      <div className="h-0 w-full lg:hidden">
        <Image src="/assets/line-4.svg" alt="" width={1512} height={2} className="block w-full" />
      </div>

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-14 pt-7.5 max-w-95.5 lg:max-w-none">
        <div className="flex flex-col gap-2 w-full lg:w-101.25 animate-[fadeInUp_0.6s_ease-out_0.4s_both]">
          <h2 className="text-sm font-normal leading-5 text-[#535a6f]">My credentials</h2>
          <ul className={`${font} text-sm font-light leading-5 text-[#70778b] space-y-2`}>
            {credentials.map((item) => (
              <li key={item} className="list-disc ml-5">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 w-full lg:w-auto animate-[fadeInUp_0.6s_ease-out_0.5s_both]">
          <h2 className="text-sm font-normal leading-5 text-[#535a6f]">Selected partners</h2>
          <PartnerList partners={partners} />
        </div>
      </div>
    </section>
  );
}

function VerticalRule({ className }: { className: string }) {
  return (
    <div className={`hidden lg:block absolute left-[58.33%] top-0 h-68.75 ${className}`}>
      <div className="w-0 h-full flex items-center justify-center">
        <div className="rotate-90 h-0 w-68.75">
          <Image src="/assets/line-2.svg" alt="" width={275} height={2} className="block" />
        </div>
      </div>
    </div>
  );
}

/**
 * Names stack on small screens with a hairline between them; on desktop they
 * pair up with their sector, which fades in on hover.
 */
export function PartnerList({
  partners,
  breakpoint = "lg",
  gridClassName = "grid-cols-2 gap-x-12 gap-y-2",
}: {
  partners: Partner[];
  breakpoint?: "lg" | "sm";
  gridClassName?: string;
}) {
  const hideAt = breakpoint === "lg" ? "lg:hidden" : "sm:hidden";
  const showAt = breakpoint === "lg" ? "hidden lg:grid" : "hidden sm:grid";

  return (
    <>
      <div className={`${hideAt} flex flex-wrap gap-x-2 gap-y-2`}>
        {partners.map((partner, i) => (
          <div key={partner.name} className="flex items-center gap-2">
            <span className={`${font} text-sm font-light leading-5 text-[#70778b]`}>
              {partner.name}
            </span>
            {i < partners.length - 1 && (
              <div className="w-0 h-5 rotate-90">
                <Image src="/assets/line-5.svg" alt="" width={20} height={2} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div className={`${showAt} ${gridClassName}`}>
        {partners.map((partner) => (
          <div key={partner.name} className="contents group/partner">
            <div className={`${font} text-sm font-light leading-5 text-[#70778b] cursor-default`}>
              {partner.name}
            </div>
            <div
              className={`${font} text-sm font-light leading-5 text-[#70778b] opacity-0 transition-opacity duration-300 group-hover/partner:opacity-100`}
            >
              {partner.sector}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
