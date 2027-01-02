import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Services", href: "/services" },
  { name: "Private cloud", href: "/private-cloud" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background">
      <div className="container-padding flex h-[68px] items-center justify-between">

        <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label="Blue Mogul Enterprise — home">
          <span className="grid h-7 w-7 place-items-center rounded-[5px] bg-primary">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path d="M6 4h6.2a4 4 0 0 1 0 8H6z" fill="#fff" />
              <path d="M6 12h7a4 4 0 0 1 0 8H6z" fill="#fff" opacity=".72" />
            </svg>
          </span>
          <span className="text-[15px] font-semibold tracking-[-0.01em] text-foreground">
            Blue Mogul
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={location === item.href ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center text-[14px] transition-colors",
                location === item.href
                  ? "font-medium text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <Link
            href="/client-portal"
            className="inline-flex min-h-11 items-center text-[14px] text-muted-foreground transition-colors hover:text-foreground"
          >
            Client portal
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-md bg-primary px-4 py-2.5 text-[14px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
          >
            Book an assessment
          </Link>
        </div>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center text-foreground md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <nav className="container-padding flex flex-col py-2" aria-label="Mobile">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "border-b border-border py-3.5 text-[15px]",
                  location === item.href
                    ? "font-medium text-foreground"
                    : "text-muted-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/client-portal"
              onClick={() => setIsOpen(false)}
              className="border-b border-border py-3.5 text-[15px] text-muted-foreground"
            >
              Client portal
            </Link>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="mt-4 mb-2 rounded-md bg-primary py-3 text-center text-[15px] font-medium text-primary-foreground"
            >
              Book an assessment
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
