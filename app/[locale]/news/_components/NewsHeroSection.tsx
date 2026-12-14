import { HeroSection } from "@/components/layout/section";

import { useTranslations } from "next-intl";

export default function NewsHeroSection() {
  const t = useTranslations("newsPage.hero");

  return (
    <HeroSection
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
      titleClassName="max-w-4xl"
    />
  );
}
