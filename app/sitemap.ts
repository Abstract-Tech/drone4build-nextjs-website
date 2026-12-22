import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { SITE_PAGES, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.flatMap((page) => {
    const url = (locale: string) =>
      `${SITE_URL}/${locale}/${page && `${page}/`}`;
    const languages = Object.fromEntries(
      routing.locales.map((locale) => [locale, url(locale)]),
    );

    return routing.locales.map((locale) => ({
      url: url(locale),
      alternates: { languages },
    }));
  });
}
