import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";

const groups = [
  {
    title: "Managed IT",
    summary:
      "Complete IT management, tailored to what you actually run. We handle the heavy lifting so your team can focus on the business.",
    capabilities: [
      "Microsoft 365 management",
      "Nextcloud integration",
      "Automated patching",
      "Desktop as a service",
      "Cloud infrastructure support",
    ],
  },
  {
    title: "Cybersecurity",
    summary:
      "Enterprise-grade protection against modern threats, built on the assumption that something will eventually get through.",
    capabilities: [
      "Security audits",
      "Endpoint protection",
      "Continuous monitoring",
      "Threat response",
    ],
  },
  {
    title: "Connectivity",
    summary:
      "Reliable high-speed connectivity is the backbone of a modern business. Fiber, wireless and 5G options through Blue Mogul Connect.",
    capabilities: [
      "Blue Mogul Connect fiber sales and install",
      "Global 5G connectivity",
      "Wireless backups",
      "Redundant networks",
    ],
  },
  {
    title: "Voice",
    summary:
      "Modernise your communications. From Cloud PBX to SIP trunking, we keep the line clear for your team and your clients.",
    capabilities: ["Cloud PBX systems", "SIP trunking", "Unified communications"],
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        image="/images/fibre-optic.jpg"
        title="Services"
        intro="IT, security, connectivity and voice for business and dealer clients across Texas, Louisiana and North Carolina. Everything below is delivered by the same team that answers the phone."
      />

      <div className="container-padding">
        {groups.map((group) => (
          <section key={group.title} className="border-b border-border py-12 lg:py-14">
            <div className="grid gap-8 lg:grid-cols-[220px_1fr_1fr] lg:gap-12">
              <h2 className="text-[1.35rem] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground">
                {group.title}
              </h2>

              <p className="max-w-[58ch] text-[15px] leading-[1.7] text-muted-foreground">
                {group.summary}
              </p>

              <ul className="max-w-[38ch] space-y-2.5">
                {group.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="border-t border-border pt-2.5 text-[15px] text-foreground first:border-t-0 first:pt-0"
                  >
                    {capability}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <section className="container-padding py-12 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-[24ch] text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
              Need something that is not on this list?
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.65] text-muted-foreground">
              Every business is different. Tell us what you are trying to do and we will say
              plainly whether we are the right shop for it.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
          >
            Talk to us
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
