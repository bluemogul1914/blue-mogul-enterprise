# Design

<!-- impeccable:design-schema 1 -->

## World

The category standard, executed at full craft. White ground, navy ink, one blue
reserved for action and links, hairline rules, generous vertical rhythm. No
metaphor, no gradients, no glow, no decorative illustration. The page should
read as disciplined at a glance, and disappear behind the content on the second
look.

## Tokens (`client/src/index.css`)

| token | value | use |
|---|---|---|
| `--background` | `0 0% 100%` | page ground |
| `--foreground` | `222 47% 11%` | body ink, headings |
| `--surface` | `210 20% 98%` | alternating band, footer, quiet panels |
| `--primary` | `215 100% 34%` (#0047AB) | actions, links, one accent phrase per page |
| `--primary-hover` | `215 100% 28%` | action hover only |
| `--muted-foreground` | `215 20% 40%` | secondary text; 5.0:1 on white |
| `--border` | `220 14% 91%` | hairlines, panel borders, input edges |
| `--accent` | `214 95% 96%` | selected/tinted row only |
| `--radius` | `0.5rem` | controls and panels |

Faces: Geist for everything (`--font-sans`, `--font-display`), Geist Mono only
for code or measured data. No second display face.

## Type scale

- Page h1: `text-[2.5rem] sm:text-[3rem] lg:text-[3.4rem]`, weight 600, `leading-[1.06]`, `tracking-[-0.03em]`, max `20ch`.
- Section h2: `text-[1.5rem] sm:text-[1.75rem]`, weight 600, `leading-[1.2]`, `tracking-[-0.025em]`.
- Sub-section h3: `text-[17px]`, weight 600.
- Body: `text-[15px]`–`text-[17px]`, `leading-[1.65]`, max `62ch`, `text-muted-foreground` for secondary.
- Labels: `text-[13px]` `uppercase tracking-[0.06em] text-muted-foreground`.

## Components

- **Header**: fixed, 68px, solid `--background`, hairline bottom border; wordmark + dot mark; nav text links; "Client portal" text link; one primary button "Book an assessment".
- **Button (primary)**: `rounded-md bg-primary px-6 py-3.5 text-[15px] font-medium text-primary-foreground`, hover `--primary-hover`.
- **Secondary action**: text link with a 4px arrow that shifts 2px on hover. No outlined twin button.
- **Panel**: `rounded-lg border border-border p-6`, rows separated by `border-t border-border`; a definition list, never a nested card.
- **Service list**: rows of `[200px name | description | Details →]` separated by hairlines. Never a grid of equal icon+heading+text cards.
- **Footer**: `bg-surface border-t`, four columns, real contact details, © line with the service area.
- **Cookie banner**: white card, border, primary + outline buttons; links are `text-primary underline`.
- **Chat**: floating launcher bottom-right, two buttons (Technical support / Sales & pricing) inside the widget; never intent inference.

## Rules

1. One blue phrase per page, in the h1 only; blue elsewhere means "actionable".
2. No eyebrow/kicker above a heading. No gradient text. No coloured glow shadows. No one-sided border bars on rounded boxes.
3. Motion: at most one authored moment per page, transform-only, `prefers-reduced-motion` respected. Content is visible with motion disabled.
4. Every claim traces to a named client, a real capability, or a verifiable fact. Never invent prices, response times, benchmarks or client names.
5. WCAG AA at 390px and 1440px: body ≥4.5:1, large ≥3:1, no horizontal overflow.
6. Sections alternate between `bg-background` and `bg-surface` at most once; separate with hairlines, not shadows.
