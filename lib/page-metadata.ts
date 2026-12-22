import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

// The layout's title template turns this into "Drone4Build | <page>".
export function pageMetadata(titleKey: string, descriptionKey: string) {
  return async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations();
    return {
      title: t(titleKey),
      description: t(`pageDescriptions.${descriptionKey}`),
    };
  };
}
