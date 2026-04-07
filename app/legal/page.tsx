import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Legal \u2014 Privacy, Terms & Refund Policy",
  description:
    "OffloadCrew privacy policy, terms of service, and refund policy.",
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-[family-name:var(--font-jetbrains-mono)] text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-[var(--color-accent-text)] mb-4">
      {children}
    </p>
  );
}

function Heading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.025em] text-[var(--color-text-primary)] leading-[1.1] mb-6 scroll-mt-24"
      style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
    >
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-[family-name:var(--font-instrument-sans)] text-[1.125rem] font-semibold tracking-[-0.01em] text-[var(--color-text-primary)] mt-8 mb-3">
      {children}
    </h3>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[1rem] leading-[1.7] text-[var(--color-text-secondary)] mb-4">
      {children}
    </p>
  );
}

export default function LegalPage() {
  return (
    <>
      <Navigation />
      <main className="pt-[72px]">
        {/* Header */}
        <section className="bg-[var(--color-bg)] py-16 md:py-24">
          <div className="w-full max-w-content mx-auto px-6 md:px-8">
            <SectionLabel>Legal</SectionLabel>
            <h1
              className="font-[family-name:var(--font-instrument-sans)] font-semibold tracking-[-0.03em] text-[var(--color-text-primary)] leading-[1.05] mb-6"
              style={{ fontSize: "clamp(2.5rem, 5vw, 4rem)" }}
            >
              Privacy, Terms & Refund Policy
            </h1>
            <p className="text-[1.125rem] leading-[1.7] text-[var(--color-text-secondary)] max-w-[600px] mb-8">
              Last updated: April 2026. These policies govern your use of
              OffloadCrew&rsquo;s services. We keep things straightforward.
            </p>
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              <a
                href="#privacy"
                className="text-[0.9375rem] font-medium text-[var(--color-accent-text)] hover:text-[var(--color-accent)] transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-[0.9375rem] font-medium text-[var(--color-accent-text)] hover:text-[var(--color-accent)] transition-colors"
              >
                Terms of Service
              </a>
              <a
                href="#refund"
                className="text-[0.9375rem] font-medium text-[var(--color-accent-text)] hover:text-[var(--color-accent)] transition-colors"
              >
                Refund Policy
              </a>
            </nav>
          </div>
        </section>

        {/* Privacy Policy */}
        <section className="bg-[var(--color-bg-elevated)] py-[clamp(60px,10vh,120px)]">
          <div className="w-full max-w-[780px] mx-auto px-6 md:px-8">
            <Heading id="privacy">Privacy Policy</Heading>

            <SubHeading>What we collect</SubHeading>
            <P>
              When you book a call, fill out a form, or communicate with us, we
              collect the information you provide: your name, email address,
              phone number, company name, and details about your staffing needs.
              We also collect standard analytics data (pages visited, time on
              site, referring source) through cookies and similar technologies.
            </P>

            <SubHeading>How we use it</SubHeading>
            <P>
              We use your information to match you with suitable assistant
              candidates, communicate about our services, process payments, and
              improve our service. We do not sell, rent, or share your personal
              information with third parties for their marketing purposes.
            </P>

            <SubHeading>Third-party services</SubHeading>
            <P>
              We use a limited number of third-party services to operate our
              business: Cal.com for scheduling, Stripe for payment processing,
              and standard analytics tools for website performance. Each of these
              services has their own privacy policy governing how they handle
              your data.
            </P>

            <SubHeading>Your assistant&rsquo;s access</SubHeading>
            <P>
              When we place an assistant with your company, they will have access
              to the systems and information you choose to share with them
              (QuickBooks, email, permit portals, etc.). OffloadCrew requires all
              assistants to sign confidentiality agreements. You control what
              your assistant can access, and you can revoke access at any time.
            </P>

            <SubHeading>Data retention</SubHeading>
            <P>
              We retain your contact information and service records for the
              duration of our business relationship and for a reasonable period
              afterward for accounting, legal, and communication purposes. You
              can request deletion of your data by emailing us.
            </P>

            <SubHeading>Your rights</SubHeading>
            <P>
              You can request access to, correction of, or deletion of your
              personal information at any time by contacting us at
              hello@offloadcrew.com. We will respond within 30 days.
            </P>
          </div>
        </section>

        {/* Terms of Service */}
        <section className="bg-[var(--color-bg)] py-[clamp(60px,10vh,120px)]">
          <div className="w-full max-w-[780px] mx-auto px-6 md:px-8">
            <Heading id="terms">Terms of Service</Heading>

            <SubHeading>What OffloadCrew provides</SubHeading>
            <P>
              OffloadCrew is a managed staffing service. We source, vet, and
              place virtual assistants with construction companies, builders, and
              trades businesses. We are not an employment agency &mdash; your
              assistant is not your employee. OffloadCrew manages the
              relationship with the assistant, including compensation and
              performance oversight.
            </P>

            <SubHeading>Your responsibilities</SubHeading>
            <P>
              You agree to provide your assistant with the system access,
              information, and direction they need to do their job. You agree to
              communicate directly with your assistant about task priorities and
              expectations. You are responsible for the accuracy of information
              you provide to your assistant (financial records, permit
              applications, client communications, etc.).
            </P>

            <SubHeading>Billing and payment</SubHeading>
            <P>
              Services are billed monthly in advance. Payment is due on the date
              specified in your service agreement. We accept major credit cards
              and ACH transfers. If payment is not received within 14 days of the
              due date, we reserve the right to pause your assistant&rsquo;s
              services until the balance is resolved.
            </P>

            <SubHeading>Trial period</SubHeading>
            <P>
              New placements include a two-week trial period. During this time,
              you can assess whether your assistant is the right fit. If
              you&rsquo;re not satisfied, let us know before the trial ends and
              we will source replacement candidates at no additional cost. See
              our Refund Policy below for details on trial-period billing.
            </P>

            <SubHeading>Replacement guarantee</SubHeading>
            <P>
              If your assistant isn&rsquo;t working out after the trial period,
              we will replace them within one week at no extra cost. We want
              every placement to work. If we can&rsquo;t find a suitable
              replacement, we will work with you to find a resolution, which may
              include a service credit or termination of services.
            </P>

            <SubHeading>Confidentiality</SubHeading>
            <P>
              All assistants placed by OffloadCrew sign confidentiality
              agreements. We take the security of your business information
              seriously. That said, you should exercise the same judgment in
              sharing sensitive information with your assistant as you would with
              any new hire &mdash; start with what they need and expand access as
              trust is established.
            </P>

            <SubHeading>Limitation of liability</SubHeading>
            <P>
              OffloadCrew provides staffing services. We are not liable for
              errors made by your assistant in the course of their work,
              including but not limited to incorrect data entry, missed
              deadlines, or miscommunication with your clients or vendors. Our
              total liability is limited to the fees you&rsquo;ve paid in the
              most recent billing period.
            </P>

            <SubHeading>Termination</SubHeading>
            <P>
              Either party can terminate services with 14 days written notice.
              Upon termination, you will be billed for services rendered through
              the end of the notice period. Your assistant&rsquo;s access to
              your systems should be revoked upon termination &mdash; we&rsquo;ll
              help coordinate this transition.
            </P>
          </div>
        </section>

        {/* Refund Policy */}
        <section className="bg-[var(--color-bg-elevated)] py-[clamp(60px,10vh,120px)]">
          <div className="w-full max-w-[780px] mx-auto px-6 md:px-8">
            <Heading id="refund">Refund Policy</Heading>

            <SubHeading>During the trial period</SubHeading>
            <P>
              If you cancel during the two-week trial period, you will only be
              charged for the time your assistant worked, prorated from your
              monthly rate. The remainder will be refunded within 10 business
              days.
            </P>

            <SubHeading>After the trial period</SubHeading>
            <P>
              Services are billed monthly in advance and are generally
              non-refundable once the billing period has begun. If your assistant
              becomes unavailable due to circumstances on our end (illness,
              resignation, etc.), we will provide a replacement as quickly as
              possible and credit your account for any days without coverage.
            </P>

            <SubHeading>Replacement vs. refund</SubHeading>
            <P>
              If you&rsquo;re not satisfied with your assistant&rsquo;s
              performance, we strongly encourage using our replacement guarantee
              before requesting a refund. Most issues can be resolved with a
              better-matched assistant. If we&rsquo;ve attempted a replacement
              and you&rsquo;re still not satisfied, we&rsquo;ll work with you on
              a fair resolution, which may include a prorated refund or service
              credit.
            </P>

            <SubHeading>How to request a refund</SubHeading>
            <P>
              Contact us at hello@offloadcrew.com with your account details and
              the reason for your request. We&rsquo;ll respond within 2 business
              days. Approved refunds are processed within 10 business days and
              returned to your original payment method.
            </P>

            <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
              <P>
                These policies are provided as a general framework for how
                OffloadCrew operates. For questions or concerns, reach out to
                hello@offloadcrew.com. We&rsquo;re real people and we&rsquo;ll
                give you a straight answer.
              </P>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
