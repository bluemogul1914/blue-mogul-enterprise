import { Link } from "wouter";

const sections = [
  {
    title: "1. Acceptance of Terms",
    content: `By accessing our website, using our services, or signing any service agreement, you agree to be bound by these Terms & Conditions, our Privacy Policy, and any applicable Service Orders or Statements of Work. If you are entering into this Agreement on behalf of a company or legal entity, you represent that you have the authority to bind such entity.`,
  },
  {
    title: "2. Services",
    items: [
      { label: "Managed IT Services", text: "Remote monitoring, help desk, patch management, endpoint protection." },
      { label: "Nextcloud Private Cloud", text: "Secure file hosting, collaboration, document editing." },
      { label: "Fiber Internet", text: "High-speed broadband connectivity." },
      { label: "Voice Services", text: "VoIP phone systems via Voip.ms." },
      { label: "Cybersecurity", text: "Security monitoring, audits, incident response." },
      { label: "Consulting", text: "Technology strategy and project implementation." },
    ],
  },
  {
    title: "3. Service Levels",
    content: "Standard response times: Critical (P1 — system down) 1 hour; High (P2 — major feature impaired) 4 hours; Medium (P3 — minor issue) 8 hours; Low (P4 — information request) 24 hours. Specific SLAs are defined in each Service Order.",
  },
  {
    title: "4. Fees & Payment",
    items: [
      { label: "Monthly recurring", text: "Billed in advance on the 1st of each month." },
      { label: "Payment terms", text: "Invoices due upon receipt. Late payments incur 1.5% monthly interest (18% APR)." },
      { label: "Suspension", text: "Unpaid invoices may result in service suspension. Reactivation fee: $150." },
      { label: "Price changes", text: "30 days notice. You may terminate without penalty before the change takes effect." },
    ],
  },
  {
    title: "5. Term & Termination",
    content: "Initial term is typically 12 months, auto-renewing annually with 60 days written notice to cancel. Early termination: 90 days notice required; ETL for fiber $200–$500, other services 50% of remaining contract value. Upon termination, data export available within 15 days upon request; data deleted after 90 days.",
  },
  {
    title: "6. Client Responsibilities",
    content: "You agree to provide accurate information, designate authorized contacts, provide reasonable system access, comply with security policies, maintain your own data backups, keep credentials confidential, and notify us immediately of any security incidents.",
  },
  {
    title: "7. Acceptable Use Policy",
    content: "You may not use our services to violate any law, infringe intellectual property, transmit malware, launch denial-of-service attacks, send spam, access unauthorized systems, or engage in phishing or fraud. Violations may result in immediate suspension or termination.",
  },
  {
    title: "8. Intellectual Property",
    content: "We retain all rights to our software, tools, AI agents, workflows, documentation, and branding. You receive a limited, non-exclusive, non-transferable license to use our services. You retain all rights to your data and content.",
  },
  {
    title: "9. Data Ownership",
    content: "You own all your data. We do not mine, sell, or use your data for any purpose other than providing services to you. Backups are maintained as described in service agreements, but you are ultimately responsible for your critical data.",
  },
  {
    title: "10. Limitation of Liability",
    content: "Our total liability shall not exceed fees paid during the 12 months preceding the claim. Neither party shall be liable for indirect, incidental, special, consequential, or punitive damages. We are not liable for acts or omissions of third-party providers.",
  },
  {
    title: "11. Warranty Disclaimer",
    content: 'SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE." WE DISCLAIM ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.',
  },
  {
    title: "12. Dispute Resolution",
    content: "Governed by Texas law, venue in Harris County. Parties shall attempt informal resolution for 30 days before arbitration. Binding arbitration in Houston under AAA rules. All disputes resolved individually — no class actions.",
  },
  {
    title: "13. Contact",
    content: "General: info@bluemogul.biz | Support: support@bluemogul.biz | Legal: legal@bluemogul.biz | Phone: (346) 309-5514 | 801 Travis St, Houston, TX 77002",
  },
];

export default function Terms() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="max-w-[68ch] pb-12 pt-14 lg:pb-16 lg:pt-20">
            <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
              Terms &amp; Conditions
            </h1>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-muted-foreground">
              The agreement between you and Blue Mogul Enterprise, LLC covering services, fees,
              term and liability.
            </p>
            <p className="tabular mt-6 text-[13px] text-muted-foreground">
              Effective Date: March 15, 2026 · Version 1.0
            </p>
          </div>
        </div>
      </section>

      <section className="container-padding">
        <div className="max-w-[68ch] py-12 lg:py-16">
          {sections.map((section, i) => (
            <div key={section.title}>
              <h2
                className={`mb-3 text-[1.15rem] font-semibold text-foreground ${
                  i === 0 ? "" : "mt-10"
                }`}
              >
                {section.title}
              </h2>
              {section.content && (
                <p className="max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
                  {section.content}
                </p>
              )}
              {section.items && (
                <ul className="mt-1 list-disc space-y-2 pl-5 text-[15px] leading-[1.7] text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item.label}>
                      <span className="font-medium text-foreground">{item.label}:</span>{" "}
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="mt-14 border-t border-border pt-6">
            <p className="text-[13px] text-muted-foreground">
              © 2026 Blue Mogul Enterprise, LLC. All rights reserved. | Veteran-Owned | Houston,
              Texas
            </p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[13px]">
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              <Link href="/gdpr" className="text-primary hover:underline">
                GDPR
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
