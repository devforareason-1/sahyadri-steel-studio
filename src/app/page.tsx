import Hero from "@/components/Hero";
import Studio from "@/components/Studio";
import Spaces from "@/components/Spaces";
import WhySteel from "@/components/WhySteel";
import Process from "@/components/Process";
import InstagramFeed from "@/components/InstagramFeed";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import { showInstagram } from "@/data/instagram";
import { homeDescription, homeTitle, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: homeTitle,
  description: homeDescription,
  path: "/",
  absoluteTitle: true,
});

// Seven chapters, each carried by one photograph or one idea: arrival, who
// we are, the rooms, the material, the work, how we work, and a visit.
// Testimonials appear between the work and the visit once there are real,
// consented reviews (data/content.ts). The finish builder lives on the
// kitchens page and /finishes; partner brands on the kitchens page.
export default function Home() {
  return (
    <main>
      <Hero />
      <Studio />
      <Spaces />
      <WhySteel />
      {showInstagram && <InstagramFeed />}
      <Process />
      <Testimonials />
      <Contact />
    </main>
  );
}
