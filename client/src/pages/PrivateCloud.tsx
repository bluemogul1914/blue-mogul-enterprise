import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

const demoUrl = "https://nextcloud.bluemogul.us/";

const facts = [
  { label: "Experience", value: "10+ years" },
  { label: "Ownership", value: "100% veteran-owned" },
  { label: "Compliance", value: "HIPAA & GDPR" },
  { label: "Support", value: "24/7, US-based" },
];

const painPoints = [
  {
    title: "Rising costs",
    points: [
      "Per-user licensing adds up fast",
      "Annual price increases without notice",
      "Hidden fees for extra storage",
      "Example: 10 users = $1,200+/year",
    ],
  },
  {
    title: "Privacy concerns",
    points: [
      "Tech giants mining your business data",
      "No control over security policies",
      "Data stored on shared infrastructure",
      "Compliance nightmares for regulated industries",
    ],
  },
  {
    title: "Limited features",
    points: [
      "Restrictive storage limits",
      "Can't customize to your needs",
      "Vendor lock-in makes switching difficult",
      "Pay extra for basic features",
    ],
  },
];

const benefits = [
  {
    title: "Save money",
    detail:
      "One-time setup fee, no per-user licensing, predictable monthly costs. ROI in 6-12 months.",
  },
  {
    title: "Your data, your control",
    detail:
      "Hosted in US datacenters with complete data ownership. HIPAA & GDPR compliant. No tech giant surveillance.",
  },
  {
    title: "All-in-one platform",
    detail:
      "File storage & sync, online document editing, calendar & contacts, video calls & chat.",
  },
  {
    title: "Enterprise security",
    detail:
      "SSL/TLS encryption, daily automated backups, 99.9% uptime guarantee, 24/7 monitoring.",
  },
  {
    title: "Full support",
    detail:
      "US-based expert help, training included. Phone: 346.309.5514. Same-day response.",
  },
  {
    title: "Professional setup",
    detail:
      "Custom domain, mobile & desktop apps, migration assistance, ongoing maintenance.",
  },
];

const comparison = [
  { feature: "Monthly cost (10 users)", google: "$120+", microsoft: "$125+", bluemogul: "$35 (total!)" },
  { feature: "Setup fee", google: "$0", microsoft: "$0", bluemogul: "$199-499 (one-time)" },
  { feature: "Data ownership", google: "No", microsoft: "No", bluemogul: "Yes" },
  { feature: "Per-user fees", google: "Yes", microsoft: "Yes", bluemogul: "No" },
  { feature: "Storage limits", google: "30GB-2TB", microsoft: "1TB", bluemogul: "Flexible" },
  { feature: "HIPAA compliant", google: "Extra cost", microsoft: "Extra cost", bluemogul: "Included" },
  { feature: "File storage", google: "Yes", microsoft: "Yes", bluemogul: "Yes" },
  { feature: "Office suite", google: "Yes", microsoft: "Yes", bluemogul: "Yes" },
  { feature: "Video calls", google: "Meet", microsoft: "Teams", bluemogul: "Talk" },
  { feature: "Calendar/contacts", google: "Yes", microsoft: "Yes", bluemogul: "Yes" },
  { feature: "US-based support", google: "No", microsoft: "No", bluemogul: "Yes" },
  { feature: "Annual cost (10 users)", google: "$1,440", microsoft: "$1,500", bluemogul: "$420 + setup" },
];

const plans = [
  {
    name: "Starter",
    subtitle: "Perfect for individuals & micro-businesses",
    setup: "$199",
    monthly: "$25",
    delivery: "2 business days",
    features: [
      "50GB secure storage",
      "SSL certificate (HTTPS)",
      "Custom domain setup",
      "File sync & share",
      "Email support",
      "Setup documentation",
    ],
  },
  {
    name: "Business Pro",
    subtitle: "Perfect for small businesses (up to 15 users)",
    setup: "$299",
    monthly: "$35",
    delivery: "3 business days",
    popular: true,
    features: [
      "Everything in Starter PLUS",
      "100GB secure storage",
      "OnlyOffice integration",
      "Calendar & contacts",
      "Mobile & desktop apps",
      "Video calls & chat (Talk)",
      "Email & phone support",
      "30-minute video training",
    ],
  },
  {
    name: "Enterprise",
    subtitle: "Complete Microsoft 365 replacement",
    setup: "$499",
    monthly: "$45",
    delivery: "5 business days",
    features: [
      "Everything in Business Pro PLUS",
      "250GB secure storage",
      "Custom branding",
      "Advanced security config",
      "External storage integration",
      "2 hours admin training",
      "Data migration (50GB)",
      "90 days priority support",
    ],
  },
];

const addOns = [
  { label: "Extra storage", value: "$10 / 50GB / month" },
  { label: "Email hosting", value: "$5 / user / month" },
  { label: "Large migrations", value: "$50 / 50GB" },
  { label: "Security audit", value: "$100" },
];

const industries = [
  {
    title: "Healthcare practices",
    detail:
      "HIPAA-compliant storage for patient data. Secure team collaboration. Business Associate Agreements available.",
    quote: "Protect sensitive patient information with private, compliant cloud storage.",
  },
  {
    title: "Legal firms",
    detail:
      "Client confidentiality. Document version control. Secure file sharing with clients. Attorney-client privilege protection.",
    quote: "Keep privileged communications truly private.",
  },
  {
    title: "Financial services",
    detail:
      "SOX compliance support. Encrypted data storage. Audit trails. Regulatory requirement adherence.",
    quote: "Meet regulatory requirements with complete data control.",
  },
  {
    title: "Creative agencies",
    detail:
      "Large file handling. Client collaboration. Version history. No storage limits on creative assets.",
    quote: "Store and share high-resolution files without limits.",
  },
  {
    title: "Remote teams",
    detail:
      "Anywhere access. Real-time collaboration. Video conferencing built-in. Team productivity tools.",
    quote: "Keep distributed teams connected and productive.",
  },
  {
    title: "Privacy-conscious businesses",
    detail:
      "Data sovereignty. No tech giant surveillance. European/US compliance. Complete control.",
    quote: "Your data stays yours, always.",
  },
];

const credentials = [
  { label: "10+ years IT experience", value: "Managing enterprise infrastructure since 2015" },
  { label: "100% veteran-owned", value: "Military precision, reliability, and integrity" },
  {
    label: "24/7 US-based support",
    value: "Real people in Houston, not outsourced call centers",
  },
  {
    label: "Enterprise infrastructure",
    value: "Professional datacenter hosting (Dallas, Texas)",
  },
  { label: "Trusted by businesses", value: "Schools, and government agencies" },
];

const differences = [
  { label: "Real MSP, not just hosting", value: "Complete IT infrastructure management" },
  {
    label: "Custom solutions",
    value: "Every business is different, we tailor to your needs",
  },
  {
    label: "Direct phone support",
    value: "Call 346.309.5514 - we actually answer",
  },
  {
    label: "Fast deployment",
    value: "Most setups completed within 2-3 business days",
  },
  {
    label: "Long-term partnership",
    value: "We're here for the life of your business",
  },
];

export default function PrivateCloud() {
  return (
    <>
      <header className="border-b border-border">
        <div className="container-padding pt-[68px]">
          <div className="max-w-[62ch] py-16 lg:py-20">
            <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
              Take control of your <span className="text-primary">business data</span>
            </h1>
            <p className="mt-5 text-[17px] leading-[1.65] text-muted-foreground">
              Professional Nextcloud hosting from Houston's veteran-owned MSP. No per-user fees.
              Complete data privacy. Enterprise infrastructure.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link
                href="/contact"
                className="rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
              >
                Get started — free consultation
              </Link>
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground"
              >
                Try our demo
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[13px] text-muted-foreground">{fact.label}</dt>
                  <dd className="tabular mt-1 text-[15px] font-medium text-foreground">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <div className="container-padding">
        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="max-w-[34ch] text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Tired of paying Google, Microsoft and Dropbox every month?
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            You're not alone. Thousands of businesses are discovering the hidden costs and risks of
            traditional cloud providers.
          </p>

          <div className="mt-8 border-t border-border">
            {painPoints.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 border-b border-border py-5 md:grid-cols-[220px_1fr] md:gap-10"
              >
                <h3 className="text-[17px] font-semibold text-foreground">{item.title}</h3>
                <ul className="max-w-[62ch] space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="text-[15px] leading-[1.7] text-muted-foreground">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="max-w-[34ch] text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Your own private cloud — complete control, lower costs
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            Blue Mogul MSP hosts your Nextcloud instance on enterprise infrastructure in
            professional US datacenters.
          </p>

          <dl className="mt-8 border-t border-border">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="grid gap-1.5 border-b border-border py-5 md:grid-cols-[220px_1fr] md:gap-10"
              >
                <dt className="text-[17px] font-semibold text-foreground">{benefit.title}</dt>
                <dd className="max-w-[62ch] text-[15px] leading-[1.7] text-muted-foreground">
                  {benefit.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="max-w-[34ch] text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Nextcloud vs. Google Workspace and Microsoft 365
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            See how Blue Mogul's private cloud solution compares to the major providers.
          </p>

          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-[15px]">
              <caption className="sr-only">
                Feature comparison between Google Workspace, Microsoft 365 and Blue Mogul Nextcloud
              </caption>
              <thead>
                <tr className="border-b border-border">
                  <th
                    scope="col"
                    className="py-3 pr-6 text-left text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground"
                  >
                    Feature
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground"
                  >
                    Google Workspace
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground"
                  >
                    Microsoft 365
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-left text-[13px] font-medium uppercase tracking-[0.06em] text-foreground"
                  >
                    Blue Mogul Nextcloud
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.feature} className="border-b border-border last:border-b-0">
                    <th
                      scope="row"
                      className="py-3 pr-6 text-left text-[15px] font-normal text-foreground"
                    >
                      {row.feature}
                    </th>
                    <td className="tabular px-4 py-3 text-[15px] text-muted-foreground">
                      {row.google}
                    </td>
                    <td className="tabular px-4 py-3 text-[15px] text-muted-foreground">
                      {row.microsoft}
                    </td>
                    <td className="tabular px-4 py-3 text-[15px] font-medium text-foreground">
                      {row.bluemogul}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-lg border border-border p-6">
            <p className="max-w-[68ch] text-[15px] leading-[1.7] text-foreground">
              <span className="font-medium">Calculate your savings:</span> with 10 users, you could
              save $1,020-$1,080 per year with Nextcloud.
            </p>
            <Link
              href="/contact"
              className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-primary"
            >
              Get your custom quote
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="max-w-[34ch] text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Simple, transparent pricing — no hidden fees
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            Choose the package that fits your business needs. All packages include professional
            setup and ongoing support.
          </p>

          <div className="mt-8 border-t border-border">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className="grid gap-5 border-b border-border py-7 md:grid-cols-[240px_1fr] md:gap-12"
              >
                <div>
                  <h3 className="text-[17px] font-semibold text-foreground">
                    {plan.name}
                    {plan.popular && (
                      <span className="ml-2 text-[13px] font-normal text-muted-foreground">
                        Most popular
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 text-[13px] text-muted-foreground">{plan.subtitle}</p>
                  <dl className="mt-4 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-[14px] text-muted-foreground">One-time setup</dt>
                      <dd className="tabular text-[15px] font-medium text-foreground">
                        {plan.setup}
                      </dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4 border-t border-border pt-1.5">
                      <dt className="text-[14px] text-muted-foreground">Monthly</dt>
                      <dd className="tabular text-[15px] font-medium text-foreground">
                        {plan.monthly}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div>
                  <ul className="grid gap-x-10 gap-y-1.5 sm:grid-cols-2">
                    {plan.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-[15px] leading-[1.7] text-muted-foreground"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[13px] text-muted-foreground">
                    Delivery: <span className="tabular">{plan.delivery}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
              Add-ons available
            </h3>
            <dl className="mt-4 border-t border-border">
              {addOns.map((addOn) => (
                <div
                  key={addOn.label}
                  className="flex items-baseline justify-between gap-6 border-b border-border py-3"
                >
                  <dt className="text-[15px] text-foreground">{addOn.label}</dt>
                  <dd className="tabular shrink-0 text-[15px] text-muted-foreground">
                    {addOn.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="max-w-[34ch] text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Who benefits from private cloud solutions?
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            Blue Mogul's Nextcloud hosting is perfect for organizations that value data control,
            compliance, and cost savings.
          </p>

          <dl className="mt-8 border-t border-border">
            {industries.map((industry) => (
              <div
                key={industry.title}
                className="grid gap-1.5 border-b border-border py-5 md:grid-cols-[220px_1fr] md:gap-10"
              >
                <dt className="text-[17px] font-semibold text-foreground">{industry.title}</dt>
                <dd className="max-w-[62ch]">
                  <p className="text-[15px] leading-[1.7] text-muted-foreground">
                    {industry.detail}
                  </p>
                  <p className="mt-1.5 text-[15px] italic leading-[1.7] text-muted-foreground">
                    “{industry.quote}”
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-b border-border py-12 lg:py-14">
          <h2 className="max-w-[34ch] text-[1.35rem] font-semibold leading-[1.25] tracking-[-0.02em] text-foreground">
            Why choose Blue Mogul MSP?
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.7] text-muted-foreground">
            Trusted by businesses across Texas, Louisiana and North Carolina.
          </p>

          <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                Our credentials
              </h3>
              <dl className="mt-4 border-t border-border">
                {credentials.map((item) => (
                  <div key={item.label} className="border-b border-border py-3.5">
                    <dt className="text-[15px] font-medium text-foreground">{item.label}</dt>
                    <dd className="mt-0.5 text-[15px] leading-[1.7] text-muted-foreground">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted-foreground">
                What sets us apart
              </h3>
              <dl className="mt-4 border-t border-border">
                {differences.map((item) => (
                  <div key={item.label} className="border-b border-border py-3.5">
                    <dt className="text-[15px] font-medium text-foreground">{item.label}</dt>
                    <dd className="mt-0.5 text-[15px] leading-[1.7] text-muted-foreground">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </div>

      <section>
        <div className="container-padding flex flex-col gap-7 py-16 lg:flex-row lg:items-end lg:justify-between lg:py-20">
          <div>
            <h2 className="text-[1.75rem] font-semibold leading-[1.2] tracking-[-0.025em] text-foreground sm:text-[2rem]">
              Ready to take control of your data?
            </h2>
            <p className="mt-3 max-w-[58ch] text-[15px] leading-[1.7] text-muted-foreground">
              Schedule a free 15-minute consultation to discuss your needs. No obligation, no
              pressure - just expert advice from Houston's veteran-owned MSP.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <a
              href="https://docs.bluemogul.us/apps/calendar/appointment/Hb9HwMeRzEgj"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
            >
              Request a free consultation
            </a>
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[15px] font-medium text-foreground"
            >
              Try the live demo
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="tel:+134****5514" className="tabular text-[15px] font-medium text-foreground">
              346.309.5514
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
