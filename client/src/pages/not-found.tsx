import { Link } from "wouter";
import { PageHeader } from "@/components/layout/PageHeader";

export default function NotFound() {
  return (
    <div className="pb-24 lg:pb-32">
      <PageHeader
        title="404"
        intro="This page does not exist, or it has moved. Start from the homepage, or get in touch if you were looking for something specific."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/"
            className="rounded-md bg-white px-6 py-3.5 text-[15px] font-medium text-[hsl(var(--navy))] transition-colors hover:bg-[hsl(var(--link-on-dark))]"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center text-[15px] font-medium text-[hsl(var(--navy-foreground))] transition-colors hover:text-[hsl(var(--link-on-dark))]"
          >
            Contact us
          </Link>
        </div>
      </PageHeader>
    </div>
  );
}
