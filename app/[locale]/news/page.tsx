import { getTranslations } from "next-intl/server";
import ConnectSection from "../_components/ConnectSection";
import SocialSection from "../_components/SocialSection";
import NewsHeroSection from "./_components/NewsHeroSection";
import NewsNewsletterSection from "./_components/NewsNewsletterSection";

export default async function Page() {
  const t = await getTranslations("newsPage");

  return (
    <main className="drone-page min-h-screen">
      <NewsHeroSection
        eyebrow={t("hero.eyebrow")}
        title={t("hero.title")}
        description={t("hero.description")}
      />
      <NewsNewsletterSection
        title={t("newsletter.title")}
        description={t("newsletter.description")}
        comingSoon={{
          description: t("newsletter.comingSoon.description"),
          followHref: "https://www.linkedin.com/company/drone4build/",
          followLabel: t("newsletter.comingSoon.followLabel"),
          highlights: [
            {
              lead: t("newsletter.comingSoon.highlights.validation.lead"),
              rest: t("newsletter.comingSoon.highlights.validation.rest"),
            },
            {
              lead: t("newsletter.comingSoon.highlights.platform.lead"),
              rest: t("newsletter.comingSoon.highlights.platform.rest"),
            },
            {
              lead: t("newsletter.comingSoon.highlights.pilot.lead"),
              rest: t("newsletter.comingSoon.highlights.pilot.rest"),
            },
            {
              lead: t("newsletter.comingSoon.highlights.events.lead"),
              rest: t("newsletter.comingSoon.highlights.events.rest"),
            },
          ],
          issueLabel: t("newsletter.comingSoon.issueLabel"),
          previewLabel: t("newsletter.comingSoon.previewLabel"),
          signupHref: "https://forms.gle/Wo59Hk4QX3RJryyC7",
          signupLabel: t("newsletter.comingSoon.signupLabel"),
          title: t("newsletter.comingSoon.title"),
        }}
        firstIssue={{
          badge: t("newsletter.firstIssue.badge"),
          coverAlt: t("newsletter.firstIssue.coverAlt"),
          coverSrc: "/newsletters/drone4build-newsletter-01-cover.jpg",
          date: t("newsletter.firstIssue.date"),
          description: t("newsletter.firstIssue.description"),
          downloadFilename: "Drone4Build-Newsletter-01-Oct-2026.pdf",
          downloadHref: "/newsletters/drone4build-newsletter-01.pdf",
          downloadLabel: t("newsletter.firstIssue.downloadLabel"),
          highlights: [
            {
              lead: t("newsletter.firstIssue.highlights.kickoff.lead"),
              rest: t("newsletter.firstIssue.highlights.kickoff.rest"),
            },
            {
              lead: t("newsletter.firstIssue.highlights.wp2.lead"),
              rest: t("newsletter.firstIssue.highlights.wp2.rest"),
            },
            {
              lead: t("newsletter.firstIssue.highlights.madrid.lead"),
              rest: t("newsletter.firstIssue.highlights.madrid.rest"),
            },
            {
              lead: t("newsletter.firstIssue.highlights.wp3.lead"),
              rest: t("newsletter.firstIssue.highlights.wp3.rest"),
            },
          ],
          title: t("newsletter.firstIssue.title"),
        }}
        issues={{
          first: {
            code: t("newsletter.issues.first.code"),
            label: t("newsletter.issues.first.label"),
          },
          second: {
            code: t("newsletter.issues.second.code"),
            label: t("newsletter.issues.second.label"),
          },
        }}
      />
      <SocialSection />
      <ConnectSection />
    </main>
  );
}
