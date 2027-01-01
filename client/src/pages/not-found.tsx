import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="container-padding pt-[68px]">
      <div className="max-w-[62ch] pb-24 pt-20 lg:pb-32 lg:pt-28">
        <h1 className="text-[2.5rem] font-semibold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-[3rem]">
          404
        </h1>
        <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.65] text-muted-foreground">
          This page does not exist, or it has moved. Start from the homepage, or get in touch if
          you were looking for something specific.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link
            href="/"
            className="rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="text-[15px] font-medium text-foreground transition-colors hover:text-primary"
          >
            Contact us
          </Link>
        </div>
      </div>
    </div>
  );
}
