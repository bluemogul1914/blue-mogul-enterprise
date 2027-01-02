import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

// Existing destination — do not change.
const PORTAL_URL = "https://portal.bluemogul.us";

const portalSections = [
  {
    name: "Tickets",
    detail: "Who picked it up, what was done, and what is left.",
  },
  {
    name: "Projects",
    detail: "Installs and migrations, with the dates that actually held.",
  },
  {
    name: "Billing",
    detail: "Invoices and service history in one place.",
  },
];

export default function ClientPortal() {
  return (
    <div className="bg-background">
      <PageHeader
        title="Your account, in one portal."
        intro="The Blue Mogul Suite portal holds your tickets, projects and billing. It is the same record our team works from, so what you see is what we see."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="button-portal-access"
            className="rounded-md bg-white px-6 py-3.5 text-[15px] font-medium text-[hsl(var(--navy))] transition-colors hover:bg-[hsl(var(--link-on-dark))]"
          >
            Open the portal
          </a>
          <Link
            href="/contact"
            data-testid="button-contact-support"
            className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-[hsl(var(--navy-foreground))]"
          >
            Ask us first
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </PageHeader>

      {/* What is inside */}
      <section className="container-padding py-12 lg:py-14">
        <h2 className="max-w-[26ch] text-[1.5rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[1.75rem]">
          Inside the portal
        </h2>

        <div className="mt-8 border-t border-border">
          {portalSections.map((section) => (
            <div
              key={section.name}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[200px_1fr] md:items-baseline md:gap-8"
            >
              <h3 className="text-[17px] font-semibold text-foreground">{section.name}</h3>
              <p className="max-w-[62ch] text-[15px] leading-[1.65] text-muted-foreground">
                {section.detail}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 max-w-[58ch] text-[14px] leading-[1.6] text-muted-foreground">
          If the portal link does not work, call{" "}
          <a
            href="tel:+13463095514"
            data-testid="button-call-now"
            className="tabular font-medium text-foreground underline decoration-border underline-offset-[3px]"
          >
            346.309.5514
          </a>{" "}
          or use the chat — technical support, or sales and pricing. You can also{" "}
          <Link href="/contact" className="font-medium text-primary">
            send us a message
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
