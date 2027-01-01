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
      "Frontier fiber sales and installation through Blue Mogul Connect, plus voice, for single sites and multi-site dealers.",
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
  { name: "Frontier fiber installation", state: "Available" },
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
      {/* Hero */}
      <section className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="grid gap-14 py-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:py-24">

            <div>
              <h1 className="max-w-[20ch] text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem] lg:text-[3.4rem]">
                Managed IT and connectivity for Houston businesses{" "}
                <span className="text-primary">that cannot afford downtime.</span>
              </h1>

              <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.65] text-muted-foreground">
                Blue Mogul runs IT, security, fiber and private cloud for businesses across
                Texas, Louisiana and North Carolina. One team, one number, one portal — so
                when something breaks you know exactly who is answering.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link
                  href="/contact"
                  className="rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
                >
                  Book a free assessment
                </Link>
                <Link
                  href="/services"
                  className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground"
                >
                  See what we run
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-3">
                {facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                    <dd className="mt-1 text-[15px] font-medium text-foreground">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <aside className="rounded-lg border border-border p-6 lg:p-7">
              <h2 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                Inside a managed plan
              </h2>
              <ul className="mt-4">
                {included.map((item, i) => (
                  <li
                    key={item.name}
                    className={`flex items-baseline justify-between gap-4 py-3 ${
                      i > 0 ? "border-t border-border" : ""
                    }`}
                  >
                    <span className="text-[15px] text-foreground">{item.name}</span>
                    <span className="shrink-0 text-[13px] text-muted-foreground">{item.state}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
              >
                Compare what is covered
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="container-padding py-16 lg:py-20">
        <h2 className="max-w-[26ch] text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
          What we run for you
        </h2>
        <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-muted-foreground">
          Four things, done properly. Most clients start with one and end up handing us all
          four because the handoffs between vendors are where things break.
        </p>

        <div className="mt-10 border-t border-border">
          {services.map((service) => (
            <div
              key={service.name}
              className="grid gap-2 border-b border-border py-7 md:grid-cols-[200px_1fr_auto] md:items-baseline md:gap-8"
            >
              <h3 className="text-[17px] font-semibold text-foreground">{service.name}</h3>
              <p className="max-w-[62ch] text-[15px] leading-[1.65] text-muted-foreground">
                {service.detail}
              </p>
              <Link
                href={service.href}
                className="inline-flex items-center gap-1 text-[14px] font-medium text-primary md:justify-self-end"
              >
                Details
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Proof */}
      <section className="border-y border-border bg-surface">
        <div className="container-padding grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr] lg:py-20">
          <figure>
            <blockquote className="max-w-[34ch] text-[1.4rem] font-medium leading-[1.45] tracking-[-0.015em] text-foreground sm:text-[1.6rem]">
              “The broadband solution they implemented has dramatically improved our
              connectivity. A reliable partner we can trust.”
            </blockquote>
            <figcaption className="mt-5 text-[14px] text-muted-foreground">
              Chief executive, Stileto Chique
            </figcaption>
          </figure>

          <div>
            <h2 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
              Who we work with
            </h2>
            <ul className="mt-4">
              {clients.map((client, i) => (
                <li
                  key={client.name}
                  className={`flex items-baseline justify-between gap-4 py-3.5 ${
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
      <section className="container-padding py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <h2 className="max-w-[24ch] text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
              Every job is a ticket you can see
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
              Nothing gets fixed off the record. Each request becomes a ticket in the Blue
              Mogul Suite portal, with the work logged against it — whether it came from a
              phone call, the chat widget or the contact form.
            </p>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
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

      {/* Close */}
      <section className="border-t border-border">
        <div className="container-padding flex flex-col gap-7 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div>
            <h2 className="max-w-[24ch] text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
              Start with a free assessment
            </h2>
            <p className="mt-3 max-w-[56ch] text-[15px] leading-relaxed text-muted-foreground">
              We look at what you have, tell you what we would change, and what we would leave
              alone. No obligation, and no sales theatre.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              className="rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
            >
              Book an assessment
            </Link>
            <a
              href="tel:+13463095514"
              className="tabular text-[15px] font-medium text-foreground"
            >
              Or call 346.309.5514
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
