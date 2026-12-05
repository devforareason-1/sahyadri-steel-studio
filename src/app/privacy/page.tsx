import { site, whatsappUrl } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Sahyadri Steel Studio collects, uses, and protects your personal details when you enquire or contact our Shivamogga and Udupi studios.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main className="pb-24 pt-[calc(var(--header-height)+64px)] sm:pb-32">
      <div className="shell max-w-[760px]">
        <p className="eyebrow text-muted">Privacy Policy</p>
        <h1 className="display h-lg mt-6">
          Your details, <em>handled with care.</em>
        </h1>
        <p className="mt-4 text-sm text-muted">
          Sahyadri Steel Studio · Shivamogga &amp; Udupi, Karnataka
        </p>

        <div className="mt-12 space-y-8 text-[15px] leading-7 text-muted">
          <section>
            <h2 className="font-serif text-2xl text-graphite">
              1. Information we collect
            </h2>
            <p className="mt-3">
              When you submit an enquiry through our website, we collect the
              information you provide—such as your name, phone number, email
              address (if shared), preferred studio (Shivamogga or Udupi),
              project category (such as stainless-steel kitchens, glass-and-steel
              wardrobes, vanities, or full-home solutions), your preferred day
              to visit, and any notes you add.
            </p>
            <p className="mt-3">
              Reference photos or site details are not uploaded directly through
              the web form; if you choose to share them, they are sent directly
              via WhatsApp.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-graphite">
              2. How we use your information
            </h2>
            <p className="mt-3">
              We use your details solely to respond to your enquiry, schedule a
              studio visit or consultation, prepare estimates or design
              discussions, and follow up on your project. We do not sell or rent
              your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-graphite">
              3. Where enquiries are handled
            </h2>
            <p className="mt-3">
              Enquiries submitted on the website may be recorded for our studio
              team&apos;s follow-up workflow or handed over to WhatsApp so you can
              message our team directly. Our website is hosted on Cloudflare, which
              may process standard technical request logs required to deliver the
              site securely.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-graphite">
              4. WhatsApp and Instagram
            </h2>
            <p className="mt-3">
              If you reach out to us via WhatsApp or Instagram, your messages and
              shared media are also governed by the privacy policies and terms
              of those respective platforms.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-graphite">
              5. Your choices and contact
            </h2>
            <p className="mt-3">
              You can ask us to update or remove the enquiry details you shared
              with us at any time. Reach out via{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-graphite underline underline-offset-4"
              >
                WhatsApp ({site.whatsappDisplay})
              </a>
              {site.email ? (
                <>
                  {" "}
                  or email{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="text-graphite underline underline-offset-4"
                  >
                    {site.email}
                  </a>
                </>
              ) : null}
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}