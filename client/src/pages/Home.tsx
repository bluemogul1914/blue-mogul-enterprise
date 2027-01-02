import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const services = [
  {
    name: "Managed IT",
    detail:
      "Microsoft 365, Nextcloud, patching and device-as-a-service. We run the day-to-day so your team does not have to.",
    href: "/services",
  },
  {
    name: "Cybersecurity",
    detail:
      "Layered defence, monitoring and the boring discipline that stops a bad week from becoming a bad quarter.",
    href: "/services",
  },
  {
    name: "Connectivity",
    detail:
      "Blue Mogul Connect fiber sales and installation, plus voice, for single sites and multi-site dealers.",
    href: "/services",
  },
  {
    name: "Private cloud",
    detail:
      "Your own Nextcloud environment — files, sharing and backup you control, hosted and supported by us.",
    href: "/private-cloud",
  },
];

const included = [
  { name: "Microsoft 365 & Nextcloud", state: "Included" },
  { name: "Patching & device management", state: "Included" },
  { name: "Cybersecurity monitoring", state: "24/7" },
  { name: "Blue Mogul Connect fiber", state: "Available" },
  { name: "Blue Mogul Suite portal", state: "Always on" },
];

const facts = [
  { label: "Coverage", value: "TX · LA · NC" },
  { label: "Ownership", value: "Veteran-owned" },
  { label: "Support", value: "Live portal + chat" },
];

const clients = [
  { name: "Mahoney Elite Realty", role: "Broker" },
  { name: "Stileto Chique", role: "Chief executive" },
  { name: "WHF Group", role: "Chairperson" },
];

export default function Home() {
  return (
    <>
      {/* Hero — navy band with the Houston skyline behind it */}
      <section className="relative isolate overflow-hidden bg-[hsl(var(--navy))] text-[hsl(var(--navy-foreground))]">
        <img
          src="/images/houston-skyline.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
        />
        {/* Denser on the left where the copy sits, so body text stays past AA.
            On narrow screens a horizontal gradient reads as flat navy, so use a
            single lighter scrim and let the city show through. */}
        <div className="absolute inset-0 -z-10 bg-[hsl(var(--navy))]/85 lg:hidden" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-[hsl(var(--navy))] via-[hsl(var(--navy))]/92 to-[hsl(var(--navy))]/80 lg:block" />
        <div className="container-padding pt-[68px]">
          <div className="grid gap-12 py-14 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-16 lg:py-20">

            <div>
              <h1 className="max-w-[20ch] text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[2.9rem] lg:text-[3.25rem]">
                Managed IT and connectivity for Houston businesses{" "}
                <span className="text-[hsl(var(--link-on-dark))]">
                  that cannot afford downtime.
                </span>
              </h1>

              <p className="mt-5 max-w-[56ch] text-[17px] leading-[1.6] text-[hsl(var(--navy-muted))]">
                Blue Mogul runs IT, security, fiber and private cloud for businesses across
                Texas, Louisiana and North Carolina. One team, one number, one portal — so
                when something breaks you know exactly who is answering.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href="/contact"
                  className="rounded-md bg-white px-6 py-3.5 text-[15px] font-medium text-[hsl(var(--navy))] transition-colors hover:bg-[hsl(var(--link-on-dark))]"
                >
                  Book a free assessment
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium text-[hsl(var(--navy-foreground))]"
                >
                  See what we run
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-3">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[13px] text-[hsl(var(--navy-muted))]">{fact.label}</dt>
                    <dd className="mt-1 text-[15px] font-medium text-[hsl(var(--navy-foreground))]">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="rounded-lg border border-white/15 bg-white/[0.04] p-6 lg:p-7">
              <h2 className="text-[13px] font-medium uppercase tracking-[0.06em] text-[hsl(var(--navy-muted))]">
                Inside a managed plan
              </h2>
              <ul className="mt-3.5">
                {included.map((item, i) => (
                  <li
                    key={item.name}
                    className={`flex items-baseline justify-between gap-4 py-3 ${
                      i > 0 ? "border-t border-white/10" : ""
                    }`}
                  >
                    <span className="text-[15px] text-[hsl(var(--navy-foreground))]">
                      {item.name}
                    </span>
                    <span className="shrink-0 text-[13px] text-[hsl(var(--navy-muted))]">
                      {item.state}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-[14px] font-medium text-[hsl(var(--link-on-dark))]"
              >
                Compare what is covered
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-padding py-12 lg:py-16">
        <h2 className="max-w-[26ch] text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
          What we run for you
        </h2>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-muted-foreground">
          Four things, done properly. Most clients start with one and end up handing us all
          four because the handoffs between vendors are where things break.
        </p>

        <div className="mt-8 border-t border-border">
          {services.map((service) => (
            <div
              key={service.name}
              className="grid gap-2 border-b border-border py-6 md:grid-cols-[200px_1fr] md:items-baseline md:gap-8"
            >
              <h3 className="text-[17px] font-semibold text-foreground">{service.name}</h3>
              {/* The link sits right after the copy rather than pinned to the far
                  edge, which left a dead gap on wide screens. */}
              <div className="space-y-1 md:flex md:flex-wrap md:items-baseline md:gap-x-6 md:space-y-0">
                <p className="max-w-[62ch] text-[15px] leading-[1.6] text-muted-foreground">
                  {service.detail}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex min-h-11 items-center gap-1 text-[14px] font-medium text-primary"
                >
                  Details
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Proof */}
      <section className="border-y border-border bg-surface">
        <div className="container-padding grid gap-10 py-12 lg:grid-cols-[1.3fr_1fr] lg:py-16">
          <figure>
            <blockquote className="max-w-[34ch] text-[1.35rem] font-medium leading-[1.45] tracking-[-0.015em] text-foreground sm:text-[1.5rem]">
              “The broadband solution they implemented has dramatically improved our
              connectivity. A reliable partner we can trust.”
            </blockquote>
            <figcaption className="mt-4 text-[14px] text-muted-foreground">
              Chief executive, Stileto Chique
            </figcaption>
          </figure>

          <div>
            <h2 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
              Who we work with
            </h2>
            <ul className="mt-3">
              {clients.map((client, i) => (
                <li
                  key={client.name}
                  className={`flex items-baseline justify-between gap-4 py-3 ${
                    i > 0 ? "border-t border-border" : ""
                  }`}
                >
                  <span className="text-[15px] font-medium text-foreground">{client.name}</span>
                  <span className="shrink-0 text-[13px] text-muted-foreground">{client.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="container-padding py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div>
            <h2 className="max-w-[24ch] text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[1.9rem]">
              Every job is a ticket you can see
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
              Nothing gets fixed off the record. Each request becomes a ticket in the Blue
              Mogul Suite portal, with the work logged against it — whether it came from a
              phone call, the chat widget or the contact form.
            </p>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
              If you are evaluating us, ask for a walkthrough of a real ticket queue. It is
              the fastest way to tell an operator from a reseller.
            </p>
          </div>

          <div className="rounded-lg border border-border p-6 lg:p-7">
            <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
              In the portal
            </h3>
            <ul className="mt-4 space-y-4">
              <li>
                <p className="text-[15px] font-medium text-foreground">Tickets</p>
                <p className="mt-0.5 text-[14px] leading-relaxed text-muted-foreground">
                  Who picked it up, what was done, what is left.
                </p>
              </li>
              <li className="border-t border-border pt-4">
                <p className="text-[15px] font-medium text-foreground">Projects</p>
                <p className="mt-0.5 text-[14px] leading-relaxed text-muted-foreground">
                  Installs and migrations, with the dates that actually held.
                </p>
              </li>
              <li className="border-t border-border pt-4">
                <p className="text-[15px] font-medium text-foreground">Billing</p>
                <p className="mt-0.5 text-[14px] leading-relaxed text-muted-foreground">
                  Invoices and service history in one place.
                </p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Close — blue action band, as on the live site */}
      <section className="bg-primary text-primary-foreground">
        <div className="container-padding flex flex-col gap-6 py-12 lg:flex-row lg:items-end lg:justify-between lg:py-14">
          <div>
            <h2 className="max-w-[24ch] text-[1.6rem] font-semibold leading-[1.2] tracking-[-0.025em] sm:text-[1.9rem]">
              Start with a free assessment
            </h2>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-white/85">
              We look at what you have, tell you what we would change, and what we would leave
              alone. No obligation, and no sales theatre.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              className="rounded-md bg-white px-6 py-3.5 text-[15px] font-medium text-primary transition-colors hover:bg-white/90"
            >
              Book an assessment
            </Link>
            <a
              href="tel:+13463095514"
              className="tabular inline-flex min-h-11 items-center text-[15px] font-medium text-primary-foreground"
            >
              Or call 346.309.5514
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
