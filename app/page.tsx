import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Credentials from "@/components/Credentials";
import Work from "@/components/Work";
import SiteShell from "@/components/SiteShell";

export default function Page() {
  return (
    <SiteShell>
      <div className="mx-auto max-w-full lg:max-w-378">
        <Header />
        <Hero />
        <Credentials />
      </div>
      <Work />
    </SiteShell>
  );
}
