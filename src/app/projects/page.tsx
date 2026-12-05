import Projects from "@/components/Projects";
import TrustGuarantee from "@/components/TrustGuarantee";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Design Directions & Studio Archive",
  description:
    "Browse illustrative stainless-steel kitchen, glass wardrobe, vanity, and full-home design directions curated by Sahyadri Steel Studio in Shivamogga and Udupi.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main>
      <Projects standalone />
      <TrustGuarantee tone="stone" />
    </main>
  );
}
