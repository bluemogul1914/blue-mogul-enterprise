import { Link } from "wouter";
import { Linkedin, Facebook } from "lucide-react";

const columns = [
  {
    title: "Services",
    links: [
      { name: "Managed IT", href: "/services" },
      { name: "Cybersecurity", href: "/services" },
      { name: "Broadband & voice", href: "/services" },
      { name: "Private cloud", href: "/private-cloud" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: "/contact" },
      { name: "Client portal", href: "/client-portal" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy", href: "/privacy" },
      { name: "Terms", href: "/terms" },
      { name: "GDPR", href: "/gdpr" },
    ],
  },
];

export function Footer() {
  const renderColumn = (column: (typeof columns)[number]) => (
    <nav key={column.title} aria-label={column.title}>
      <h2 className="text-[13px] font-medium text-[hsl(var(--navy-foreground))]">
        {column.title}
      </h2>
      <ul className="mt-2 space-y-0">
        {column.links.map((link) => (
          <li key={link.name}>
            <Link
              href={link.href}
              className="inline-flex min-h-11 items-center text-[14px] text-[hsl(var(--navy-muted))] transition-colors hover:text-[hsl(var(--link-on-dark))]"
            >
              {link.name}
            </Link>
          </li>
        ))}
        {column.title === "Company" && (
          <li>
            <a
              href="https://go.mypartner.io/business-financing/?ref=0014x000018k8VEAAY"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-[14px] text-[hsl(var(--navy-muted))] transition-colors hover:text-[hsl(var(--link-on-dark))]"
            >
              Financing
            </a>
          </li>
        )}
      </ul>
    </nav>
  );

  return (
    <footer className="bg-[hsl(var(--navy))] text-[hsl(var(--navy-foreground))]">
      <div className="container-padding py-10 lg:py-12">
        <div className="grid gap-8 md:grid-cols-[1.5fr_repeat(3,1fr)] md:gap-10">

          <div>
            <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="Blue Mogul Enterprise — home">
              <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path d="M6 4h6.2a4 4 0 0 1 0 8H6z" fill="#fff" />
                  <path d="M6 12h7a4 4 0 0 1 0 8H6z" fill="#fff" opacity=".72" />
                </svg>
              </span>
              <span className="text-[15px] font-semibold">Blue Mogul</span>
            </Link>

            <p className="mt-4 max-w-[36ch] text-[14px] leading-relaxed text-[hsl(var(--navy-muted))]">
              Veteran-owned Houston MSP delivering private cloud, managed IT and enterprise
              connectivity across Texas, Louisiana and North Carolina.
            </p>

            <div className="mt-4 space-y-0 text-[14px]">
              <a
                href="tel:+13463095514"
                className="tabular flex min-h-11 items-center text-[hsl(var(--navy-foreground))] transition-colors hover:text-[hsl(var(--link-on-dark))]"
              >
                346.309.5514
              </a>
              <a
                href="mailto:contact@bluemogul.biz"
                className="flex min-h-11 items-center text-[hsl(var(--navy-muted))] transition-colors hover:text-[hsl(var(--link-on-dark))]"
              >
                contact@bluemogul.biz
              </a>
              <p className="text-[hsl(var(--navy-muted))]">801 Travis St, Houston, TX 77002</p>
            </div>

            <div className="mt-4 flex gap-2">
              <a
                href="https://linkedin.com/company/bluemogul"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Blue Mogul on LinkedIn"
                className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-[hsl(var(--navy-muted))] transition-colors hover:border-white/30 hover:text-[hsl(var(--navy-foreground))]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/BlueMogul/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Blue Mogul on Facebook"
                className="grid h-11 w-11 place-items-center rounded-md border border-white/15 text-[hsl(var(--navy-muted))] transition-colors hover:border-white/30 hover:text-[hsl(var(--navy-foreground))]"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Two-up on a phone so 17 links at 44px do not stack into a 750px
              column. Services sits in the left column; Company and Legal stack
              in the right one, so the short Legal list does not open a new row
              on the left. md:contents puts them back as direct grid children. */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:contents">
            {renderColumn(columns[0])}
            <div className="space-y-6 md:contents">
              {renderColumn(columns[1])}
              {renderColumn(columns[2])}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-[13px] text-[hsl(var(--navy-muted))] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Blue Mogul Enterprise, LLC. Veteran-owned.</p>
          <p>Houston, Texas — serving TX, LA and NC.</p>
        </div>
      </div>
    </footer>
  );
}
