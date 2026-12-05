import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact & Studios",
  description:
    "Request a quote or visit Sahyadri Steel Studio in Shivamogga and Udupi for monsoon-proof stainless-steel kitchens, wardrobes, vanities, and full-home interiors.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <Contact standalone />
    </main>
  );
}
