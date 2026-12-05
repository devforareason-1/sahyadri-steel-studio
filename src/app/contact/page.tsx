import Contact from "@/components/Contact";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a Studio Visit",
  description:
    "Book a visit to Sahyadri Steel Studio in Shivamogga or Udupi to plan a stainless-steel kitchen, wardrobe or vanity, and see the finishes in person.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <Contact standalone />
    </main>
  );
}
