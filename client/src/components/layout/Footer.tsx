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
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-padding py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">

          <div>
            <Link href="/" className="flex items-center gap-2.5" aria-label="Blue Mogul Enterprise — home">
              <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path d="M6 4h6.2a4 4 0 0 1 0 8H6z" fill="#fff" />
                  <path d="M6 12h7a4 4 0 0 1 0 8H6z" fill="#fff" opacity=".72" />
                </svg>
              </span>
              <span className="text-[15px] font-semibold text-foreground">Blue Mogul</span>
            </Link>

            <p className="mt-4 max-w-[36ch] text-[14px] leading-relaxed text-muted-foreground">
              Veteran-owned Houston MSP delivering private cloud, managed IT and enterprise
              connectivity across Texas, Louisiana and North Carolina.
            </p>

            <div className="mt-5 space-y-1.5 text-[14px]">
              <a
                href="tel:+13463095514"
                className="tabular block text-foreground transition-colors hover:text-primary"
              >
                346.309.5514
              </a>
              <a
                href="mailto:contact@bluemogul.biz"
                className="block text-muted-foreground transition-colors hover:text-primary"
              >
                contact@bluemogul.biz
              </a>
              <p className="text-muted-foreground">801 Travis St, Houston, TX 77002</p>
            </div>

            <div className="mt-5 flex gap-2">
              <a
                href="https://linkedin.com/company/bluemogul"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Blue Mogul on LinkedIn"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://www.facebook.com/BlueMogul/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Blue Mogul on Facebook"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <h2 className="text-[13px] font-medium text-foreground">{column.title}</h2>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-muted-foreground transition-colors hover:text-primary"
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
                      className="text-[14px] text-muted-foreground transition-colors hover:text-primary"
                    >
                      Financing
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-[13px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Blue Mogul Enterprise, LLC. Veteran-owned.</p>
          <p>Houston, Texas — serving TX, LA and NC.</p>
        </div>
      </div>
    </footer>
  );
}
