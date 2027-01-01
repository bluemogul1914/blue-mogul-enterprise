import { Link } from "wouter";

const sections = [
  {
    title: "1. Introduction",
    content: `Blue Mogul Enterprise, LLC ("Blue Mogul," "we," "us," or "our") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our services, or interact with us. We are a 100% veteran-owned Texas limited liability company headquartered in Houston, Texas.`,
  },
  {
    title: "2. Information We Collect",
    items: [
      { label: "Contact & Account Info", text: "Name, email, phone number, company name, billing information when you contact us, request demos, or create an account." },
      { label: "Automatically Collected", text: "IP address, browser type, operating system, pages viewed, and device identifiers when you visit our websites." },
      { label: "Third-Party Sources", text: "Information from partners including Frontier Communications, TravelSim/BICS, Voip.ms, Vultr, Stripe, and others." },
    ],
  },
  {
    title: "3. How We Use Your Information",
    items: [
      { label: "Service Delivery", text: "Delivering, maintaining, and improving our IT services, cloud hosting, fiber internet, and voice solutions." },
      { label: "Account Management", text: "Creating and managing your account, billing, and technical support." },
      { label: "Communication", text: "Responding to inquiries, sending service updates, and marketing (you may opt out anytime)." },
      { label: "Security", text: "Detecting and preventing fraud, abuse, and security incidents." },
      { label: "Legal Compliance", text: "Complying with applicable laws and regulations." },
    ],
  },
  {
    title: "4. Legal Basis for Processing (GDPR)",
    content: "For individuals in the European Economic Area, we process personal data based on contract performance, legitimate interests, consent (for marketing), and legal obligations. You may withdraw consent at any time.",
  },
  {
    title: "5. Information Sharing",
    content: "We do not sell your personal information. We share data only with trusted service providers (Frontier, Voip.ms, Vultr, Stripe, n8n, ITFlow) who are bound by confidentiality agreements, and as required by law.",
  },
  {
    title: "6. Cookies",
    content: "We use essential, analytics, functional, and (with consent) marketing cookies. You can control cookies through your browser settings. See our Cookie Policy for details.",
  },
  {
    title: "7. Data Security",
    content: "We implement SSL/TLS encryption, 24/7 security monitoring (Wazuh), regular audits, two-factor authentication for staff, and daily backups with 30-day retention at our Dallas, Texas datacenters.",
  },
  {
    title: "8. Data Retention",
    items: [
      { label: "Account information", text: "Duration of account plus 90 days." },
      { label: "Billing records", text: "7 years (legal requirements)." },
      { label: "Support tickets", text: "2 years." },
      { label: "Logs", text: "90 days." },
    ],
  },
  {
    title: "9. Your Rights",
    content: "Depending on your location, you may request access, correction, deletion, restriction, or portability of your data; object to processing; or withdraw consent. Contact privacy@bluemogul.biz. We respond within 30 days.",
  },
  {
    title: "10. California Privacy Rights (CCPA)",
    content: "California residents have the right to know what data we collect, delete personal information, and opt out of sale (we do not sell data). Contact privacy@bluemogul.biz or call (346) 309-5514.",
  },
  {
    title: "11. Children's Privacy",
    content: "Our services are not directed to individuals under 18. We do not knowingly collect information from children.",
  },
  {
    title: "12. Contact Us",
    content: "Email: privacy@bluemogul.biz | Phone: (346) 309-5514 | Mail: 801 Travis St, Houston, TX 77002 | DPO: dpo@bluemogul.biz",
  },
];

export default function Privacy() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="max-w-[68ch] pb-12 pt-14 lg:pb-16 lg:pt-20">
            <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
              Privacy Policy
            </h1>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-muted-foreground">
              How Blue Mogul Enterprise, LLC collects, uses and shares personal data, and the
              rights you have over it.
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
              <Link href="/terms" className="text-primary hover:underline">
                Terms of Service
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
