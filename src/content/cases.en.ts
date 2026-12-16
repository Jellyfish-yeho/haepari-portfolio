import type { CaseMeta } from "@/types/content";

export const casesEn: Pick<CaseMeta, "slug" | "title" | "summary">[] = [
  {
    slug: "token-refresh",
    title: "Merging concurrent token refreshes into one",
    summary:
      "When several requests got an expired-authentication response at the same time, duplicate refresh requests went out and users were logged out while working. I fixed this by sharing the one refresh in progress and retrying the waiting requests with the new token.",
  },
  {
    slug: "config-grid",
    title: "Designing a configuration-based shared grid",
    summary:
      "About 20 screens each needed a table with around 20 columns. I combined them into a shared grid where column definitions live in a configuration object and only screen-specific behavior is passed in as functions.",
  },
  {
    slug: "rental-pricing",
    title: "Real-time comparison of rental quotes by option combination",
    summary:
      "Consultants used to work out rental quotes on their own. I built a quote comparison screen where changing options such as rental period, prepayment and discounts shows the updated monthly fee right away.",
  },
];
