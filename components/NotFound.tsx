"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LinkButton from "@/components/ui/link";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main className="drone-page flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-6xl font-bold text-[var(--brand-orange)]">404</p>
      <h1 className="mt-4 text-4xl text-[var(--brand-blue)]">{t("title")}</h1>
      <p className="mt-4 mb-8 text-[var(--text-muted)]">{t("description")}</p>
      <LinkButton component={Link} href="/">
        {t("home")}
      </LinkButton>
    </main>
  );
}
