import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import buildingImg from "@assets/2118_1773371443917.jpg";

const facts = [
  { label: "Ownership", value: "Veteran-owned, founded by veterans" },
  { label: "Office", value: "801 Travis St, Houston, TX 77002" },
  { label: "Service area", value: "Texas, Louisiana and North Carolina" },
  { label: "Clients", value: "Small businesses, schools and government agencies" },
];

const principles = [
  {
    name: "Precision",
    detail: "Exact solutions for complex problems.",
  },
  {
    name: "Integrity",
    detail: "Honest advice and transparent pricing.",
  },
  {
    name: "Veteran led",
    detail:
      "Our leadership brings decades of disciplined experience from military service to the corporate IT world.",
  },
  {
    name: "Certified experts",
    detail:
      "Our team holds industry-leading certifications to ensure you receive top-tier technical support.",
  },
  {
    name: "Security first",
    detail:
      "We prioritize the security of your data in every solution we design and implement.",
  },
];

const partners = [
  "Lenovo",
  "Microsoft",
  "Verizon",
  "V2Cloud",
  "MSP Alliance",
  "D&H Distributing",
  "Dish",
];

export default function About() {
  return (
    <>
      <header className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="max-w-[62ch] py-16 lg:py-20">
            <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
              About Blue Mogul
            </h1>
            <p className="mt-5 text-[17px] leading-[1.65] text-muted-foreground">
              A veteran-owned managed service provider dedicated to empowering businesses with
              reliable, secure, and innovative technology solutions.
            </p>
          </div>
        </div>
      </header>

      <div className="container-padding">
        <section className="border-b border-border py-12 lg:py-14">
          <div className="grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
            <div>
              <h2 className="text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
                Our mission
              </h2>
              <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
                At Blue Mogul, our mission is to bring military-grade precision and reliability to
                the IT services industry. We believe that technology should be an enabler, not a
                hurdle.
              </p>
              <p className="mt-4 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
                Founded by veterans, we apply the principles of discipline, integrity, and service
                to every client relationship. Whether you are a small business, a school, or a
                government agency, we are committed to your operational success.
              </p>
            </div>

            <figure className="lg:pt-1">
              <img
                src={buildingImg}
                alt="801 Travis St, Houston TX — Blue Mogul HQ"
                className="h-64 w-full rounded-lg border border-border object-cover sm:h-80"
              />
              <figcaption className="mt-2.5 text-[13px] text-muted-foreground">
                801 Travis St, Houston, TX 77002
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            At a glance
          </h2>
          <dl className="mt-6 border-t border-border">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="grid gap-1 border-b border-border py-4 sm:grid-cols-[180px_1fr] sm:gap-8"
              >
                <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                <dd className="tabular text-[15px] text-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Why choose Blue Mogul
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            Discipline, integrity and service, applied the same way to every client
            relationship.
          </p>

          <dl className="mt-8 border-t border-border">
            {principles.map((principle) => (
              <div
                key={principle.name}
                className="grid gap-1.5 border-b border-border py-5 md:grid-cols-[200px_1fr] md:gap-8"
              >
                <dt className="text-[17px] font-semibold text-foreground">{principle.name}</dt>
                <dd className="max-w-[62ch] text-[15px] leading-[1.7] text-muted-foreground">
                  {principle.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Trusted partners and vendors
          </h2>
          <ul className="mt-6 grid border-t border-border sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
            {partners.map((name) => (
              <li
                key={name}
                className="border-b border-border py-3.5 text-[15px] text-foreground"
              >
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section>
        <div className="container-padding flex flex-col gap-7 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div>
            <h2 className="text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
              Join our growing list of partners
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.7] text-muted-foreground">
              We are proud to serve businesses across Texas, Louisiana, and North Carolina. Let us
              help you take your technology to the next level.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="/contact"
              className="rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
            >
              Work with us
            </Link>
            <Link
              href="/services"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground"
            >
              See what we run
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
