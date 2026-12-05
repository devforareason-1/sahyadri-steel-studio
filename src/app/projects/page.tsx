import Projects from "@/components/Projects";
import TrustGuarantee from "@/components/TrustGuarantee";
import { pageMetadata } from "@/lib/metadata";

// Illustrative design directions, not completed work: kept out of search,
// the navigation and the sitemap until real projects replace them.
export const metadata = {
  ...pageMetadata({
    title: "Design Directions",
    description:
      "Illustrative stainless-steel kitchen, glass wardrobe, vanity and full-home design directions from Sahyadri Steel Studio.",
    path: "/projects",
  }),
  robots: { index: false, follow: true },
};

export default function ProjectsPage() {
  return (
    <main>
      <Projects standalone />
      <TrustGuarantee tone="stone" />
    </main>
  );
}
