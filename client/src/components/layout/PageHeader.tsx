interface PageHeaderProps {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}

/**
 * Navy page header band, matching the live site's dark hero.
 * Fixed-nav offset is built in.
 */
export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <header className="bg-[hsl(var(--navy))] text-[hsl(var(--navy-foreground))]">
      <div className="container-padding pt-[68px]">
        <div className="max-w-[64ch] py-14 lg:py-16">
          <h1 className="text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[2.9rem]">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.6] text-[hsl(var(--navy-muted))]">
              {intro}
            </p>
          )}
          {children}
        </div>
      </div>
    </header>
  );
}
