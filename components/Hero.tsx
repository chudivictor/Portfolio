import Image from "next/image";
import { hero } from "@/lib/content";
import { ContactActions } from "@/components/CallToAction";

const font = "font-['Helvetica_Neue',sans-serif]";

export default function Hero() {
  return (
    <section className="px-6 pt-23 lg:px-20 lg:pt-40">
      <div className="max-w-95.5 lg:max-w-338">
        <div className="flex flex-col gap-4 lg:gap-5 lg:max-w-250.75 mb-8">
          <h1
            className={`${font} text-[32px] leading-10 lg:text-5xl lg:leading-14 text-[#292d3a] animate-[fadeInUp_0.6s_ease-out]`}
          >
            {hero.heading}
          </h1>
          <p
            className={`${font} text-base font-light leading-6 text-[#535a6f] lg:max-w-226.5 animate-[fadeInUp_0.6s_ease-out_0.1s_both]`}
          >
            {hero.body}
          </p>
        </div>
        <ContactActions className="animate-[fadeInUp_0.6s_ease-out_0.2s_both]" />
      </div>
    </section>
  );
}

/** The showreel that sits to the right of the credentials, inside the rules. */
export function HeroReel() {
  return (
    <div className="relative lg:absolute w-full lg:w-83.5 h-68.75 lg:h-68.75 lg:right-0 lg:top-0 bg-white overflow-hidden my-7.5 lg:my-0">
      <div className="relative w-full h-full bg-white overflow-hidden">
        <div className="relative w-full h-full overflow-hidden">
          <Image
            src={hero.poster}
            alt="Video thumbnail"
            fill
            priority
            className="absolute inset-0 object-cover"
          />
          <video
            src={hero.video}
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            playsInline
            loop
            preload="metadata"
          />
        </div>
      </div>
    </div>
  );
}
