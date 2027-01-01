import { Link } from "wouter";

const sections = [
  {
    title: "Our Commitment to GDPR",
    content: "Blue Mogul Enterprise, LLC is committed to protecting the personal data of individuals in the European Economic Area (EEA) and the United Kingdom in accordance with the General Data Protection Regulation (GDPR). This page summarizes your rights and how we uphold them.",
  },
  {
    title: "Data Controller",
    content: "Blue Mogul Enterprise, LLC acts as the Data Controller for personal data collected through our website and services. Our Data Protection Officer (DPO) can be contacted at dpo@bluemogul.biz.",
  },
  {
    title: "Legal Bases for Processing",
    items: [
      { label: "Contract Performance", text: "Processing necessary to deliver the services you have requested." },
      { label: "Legitimate Interests", text: "Improving services, ensuring security, and preventing fraud." },
      { label: "Consent", text: "For marketing communications — you may withdraw consent at any time." },
      { label: "Legal Obligation", text: "Complying with applicable laws and regulations." },
    ],
  },
  {
    title: "Your Rights Under GDPR",
    items: [
      { label: "Right of Access (Art. 15)", text: "Request a copy of the personal data we hold about you." },
      { label: "Right to Rectification (Art. 16)", text: "Request correction of inaccurate or incomplete data." },
      { label: "Right to Erasure (Art. 17)", text: "Request deletion of your personal data, subject to legal retention obligations." },
      { label: "Right to Restriction (Art. 18)", text: "Request that we limit how we process your data." },
      { label: "Right to Data Portability (Art. 20)", text: "Receive your data in a structured, machine-readable format." },
      { label: "Right to Object (Art. 21)", text: "Object to processing for direct marketing or legitimate interest purposes." },
      { label: "Right to Withdraw Consent", text: "Withdraw consent at any time without affecting prior processing." },
    ],
  },
  {
    title: "How to Exercise Your Rights",
    content: "Submit a request by email to privacy@bluemogul.biz or by mail to: Blue Mogul Enterprise, LLC, 801 Travis St, Houston, TX 77002. We will respond within 30 days. We may need to verify your identity before processing your request.",
  },
  {
    title: "International Data Transfers",
    content: "Your data may be processed in the United States, where our servers are located in Dallas, Texas. For EU residents, we ensure adequate safeguards through Standard Contractual Clauses (SCCs) with all subprocessors.",
  },
  {
    title: "Data Retention",
    items: [
      { label: "Account information", text: "Retained for the duration of your account plus 90 days." },
      { label: "Billing records", text: "7 years to satisfy tax and legal obligations." },
      { label: "Support tickets", text: "2 years." },
      { label: "Marketing data", text: "Until you unsubscribe." },
      { label: "Server logs", text: "90 days." },
    ],
  },
  {
    title: "Cookies & Tracking",
    content: "We use essential, analytical, and functional cookies. Marketing cookies are set only with your explicit consent. You can manage your cookie preferences through our cookie consent banner or your browser settings.",
  },
  {
    title: "Security Measures",
    content: "We protect your data with SSL/TLS encryption in transit, encryption at rest where applicable, 24/7 security monitoring via Wazuh, regular security audits, two-factor authentication for all staff, and access controls on a need-to-know basis.",
  },
  {
    title: "Filing a Complaint",
    content: "If you believe we have not handled your data appropriately, you have the right to lodge a complaint with your local data protection authority (e.g., the UK ICO or your EU Member State supervisory authority).",
  },
  {
    title: "Contact Our DPO",
    content: "Data Protection Officer: dpo@bluemogul.biz | Privacy inquiries: privacy@bluemogul.biz | Phone: (346) 309-5514 | 801 Travis St, Houston, TX 77002",
  },
];

export default function Gdpr() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="max-w-[68ch] pb-12 pt-14 lg:pb-16 lg:pt-20">
            <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
              GDPR Compliance
            </h1>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-muted-foreground">
              How Blue Mogul Enterprise, LLC handles personal data of individuals in the EEA and
              the UK, and how to exercise your rights under the GDPR.
            </p>
            <p className="tabular mt-6 text-[13px] text-muted-foreground">
              General Data Protection Regulation · Effective March 15, 2026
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
              <Link href="/terms" className="text-primary hover:underline">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
