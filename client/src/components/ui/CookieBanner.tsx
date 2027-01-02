import { useState, useEffect } from "react";
import { Link } from "wouter";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookiesAccepted");
    if (!accepted) {
      const timer = setTimeout(() => setVisible(true), 800);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem("cookiesAccepted", "essential");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-title"
      className="fixed bottom-5 left-4 right-4 z-40 rounded-lg border border-border bg-background p-5 shadow-[0_10px_30px_-12px_rgba(15,23,42,0.28)] sm:left-auto sm:right-6 sm:max-w-[380px]"
      data-testid="cookie-banner"
    >
      <p id="cookie-title" className="text-[14px] font-semibold text-foreground">
        Cookies
      </p>
      <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">
        We use essential cookies to run the site and analytics cookies to see what is
        working. Read our{" "}
        <Link href="/privacy" className="text-primary underline underline-offset-2">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms" className="text-primary underline underline-offset-2">
          Terms
        </Link>
        .
      </p>
      <div className="mt-4 flex gap-2">
        <button
          type="button"
          onClick={accept}
          className="flex-1 rounded-md bg-primary px-3 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors hover:bg-[hsl(var(--primary-hover))]"
          data-testid="button-cookie-accept"
        >
          Accept all
        </button>
        <button
          type="button"
          onClick={decline}
          className="flex-1 rounded-md border border-border px-3 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:bg-surface"
          data-testid="button-cookie-decline"
        >
          Essential only
        </button>
      </div>
    </div>
  );
}
