interface PageHeaderProps {
  title: string;
  intro?: string;
  titleTestId?: string;
  /** Optional background photograph, rendered decoratively under a navy scrim. */
  image?: string;
  children?: React.ReactNode;
}

/**
 * Navy page header band, matching the live site's dark hero.
 * Fixed-nav offset is built in.
 */
export function PageHeader({ title, intro, titleTestId, image, children }: PageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden bg-[hsl(var(--navy))] text-[hsl(var(--navy-foreground))]">
      {image && (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          {/* Scrim keeps the white heading well past AA however bright the photo is. */}
          <div className="absolute inset-0 -z-10 bg-[hsl(var(--navy))]/90" />
        </>
      )}
      <div className="container-padding pt-[68px]">
        <div className="max-w-[64ch] py-14 lg:py-16">
          <h1
            className="text-[2.4rem] font-semibold leading-[1.06] tracking-[-0.03em] sm:text-[2.9rem]"
            data-testid={titleTestId}
          >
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
