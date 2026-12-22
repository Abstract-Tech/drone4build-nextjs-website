"use client";

import { useTranslations } from "next-intl";

// Forgets the consent and the GA cookies, then reloads so the banner asks again.
function resetConsent() {
  const domains = ["", location.hostname, "drone4build.eu"];
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name !== "user_ga_consent" && !name.startsWith("_ga")) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain && `; domain=${domain}`}`;
    }
  }
  location.reload();
}

export default function CookieSettingsButton() {
  const t = useTranslations("cookieConsent");

  return (
    <button
      type="button"
      onClick={resetConsent}
      className="cursor-pointer text-sm font-medium text-[var(--brand-blue)] transition-colors hover:text-[var(--brand-orange)] hover:underline"
    >
      {t("managePreferences")}
    </button>
  );
}
