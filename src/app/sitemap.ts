import type { MetadataRoute } from "next";
import { navigation, legalLinks, headerCta } from "@/data/navigation";

const BASE = "https://www.marvelorthodontics.com.au";

const BLOG_SLUGS = [
  "do-braces-hurt-more-in-winter-comfort-tips-for-colder-months",
  "invisalign-pricing-myths-discounts-negotiation-smart-ways-to-save",
  "will-my-teeth-move-back-if-i-do-not-wear-my-retainer",
  "is-invisalign-faster-than-braces-timelines-comfort-and-what-to-expect",
  "invisalign-costs-in-sydney-what-affects-price-and-your-payment-options",
  "invisalign-vs-spark-aligners-which-right-you",
  "how-to-care-for-your-clear-aligners-your-complete-guide",
  "your-guide-to-early-orthodontic-treatment-why-timing-matters",
  "clear-aligners-vs-braces-which-is-right-for-you",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = new Set<string>(["/"]);
  for (const item of navigation) {
    routes.add(item.href);
    item.children?.forEach((c) => routes.add(c.href));
  }
  routes.add(headerCta.href);
  headerCta.children?.forEach((c) => routes.add(c.href));
  routes.add("/dentist-referrals");
  routes.add("/orthodontic-consultation-mandarin");
  legalLinks.forEach((l) => routes.add(l.href));
  BLOG_SLUGS.forEach((s) => routes.add(`/about-us/blog/${s}`));
  // Excluded on purpose: /thank-you (post-submit, noindex).

  const priority = (r: string): number =>
    r === "/"
      ? 1.0
      : legalLinks.some((l) => l.href === r)
        ? 0.3
        : r.startsWith("/about-us/blog/")
          ? 0.5
          : 0.7;

  return [...routes].map((r) => ({
    url: `${BASE}${r === "/" ? "" : r}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: priority(r),
  }));
}
