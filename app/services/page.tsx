import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import SiteShell from "@/components/SiteShell";
import { ContactActions } from "@/components/CallToAction";
import { PartnerList } from "@/components/Credentials";
import { ServicesTestimonials } from "@/components/Testimonials";
import { services, site } from "@/lib/content";

const font = "font-['Helvetica_Neue',sans-serif]";

export const metadata: Metadata = {
  title: `Services - ${site.name}`,
  description: services.body,
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-full lg:max-w-378">
        <Header />

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 px-6 lg:px-20 pt-12 lg:pt-20 pb-12 lg:pb-20">
          <div className="flex flex-col gap-10 w-full lg:w-161 shrink-0">
            <div className="relative w-full lg:w-161 h-70 lg:h-126.5 shrink-0 animate-[fadeInUp_0.6s_ease-out]">
              <Image
                src={services.banner}
                alt="Services"
                fill
                priority
                className="object-cover rounded-lg"
              />
            </div>
            <div className="hidden lg:block">
              <ServicesTestimonials />
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:gap-10 w-full lg:w-162">
            <div className="flex flex-col gap-5 animate-[fadeInUp_0.6s_ease-out_0.1s_both]">
              <h1 className="text-5xl lg:text-[48px] font-normal leading-14 lg:leading-[56px] text-[#292d3a]">
                {services.heading}
              </h1>
              <p className={`${font} text-base font-light leading-6 text-[#535a6f]`}>
                {services.body}
              </p>
              <ContactActions />
            </div>

            <div className="flex flex-col gap-8 lg:gap-10">
              <ListBlock
                title="What I do"
                items={services.whatIDo}
                className="animate-[fadeInUp_0.6s_ease-out_0.2s_both]"
              />
              <ListBlock
                title="My process"
                items={services.process}
                className="animate-[fadeInUp_0.6s_ease-out_0.3s_both]"
              />
              <div className="flex flex-col gap-2 animate-[fadeInUp_0.6s_ease-out_0.4s_both]">
                <h2 className="text-sm font-normal leading-5 text-[#535a6f]">Selected partners</h2>
                <PartnerList
                  partners={services.partners}
                  breakpoint="sm"
                  gridClassName="grid-cols-[auto_auto] gap-x-3 gap-y-2 w-fit"
                />
              </div>
            </div>

            <div className="lg:hidden">
              <ServicesTestimonials />
            </div>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}

function ListBlock({
  title,
  items,
  className,
}: {
  title: string;
  items: string[];
  className: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <h2 className="text-sm font-normal leading-5 text-[#535a6f]">{title}</h2>
      <ul className="text-sm font-light leading-5 text-[#70778b] space-y-2">
        {items.map((item) => (
          <li key={item} className="list-disc ml-5">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
